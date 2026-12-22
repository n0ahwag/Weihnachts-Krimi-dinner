# Nur den reinen Text senden: Dieses Modell liest Regieanweisungen mit vor.
# Erzeugt die Erzählerstimme: python3 tools/voice.py docs/cases/test.js docs/media/voice
import sys,json,base64,subprocess,time,os,urllib.request,urllib.error
src,out=sys.argv[1:3]; force=sys.argv[3:]
N=json.loads(subprocess.check_output(["node","-e","global.window=globalThis;require(require('path').resolve(process.argv[1]));console.log(JSON.stringify(CASE.narration))",src]))
only=os.environ.get("ONLY"); N={k:v for k,v in N.items() if not only or k in only.split(",")}
for k,t in N.items():
    f=f"{out}/{k}.mp3"
    if os.path.exists(f) and k not in force: continue
    b={"contents":[{"parts":[{"text":t}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Algieba"}}}}}
    for i in range(5):
        try:
            q=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/"+os.environ.get("TTS_MODEL","gemini-3.8-flash-tts")+":generateContent",json.dumps(b).encode(),{"content-type":"application/json","x-goog-api-key":os.environ.get("GEMINI_API_KEY","dummy")})
            d=json.load(urllib.request.urlopen(q,timeout=180)); p=d["candidates"][0]["content"]["parts"][0]["inlineData"]; break
        except urllib.error.HTTPError as e: print(k,e.code,e.read()[:300]); time.sleep(25)
        except Exception as e: print(k,repr(e)); time.sleep(8)
    else: print("FEHLT",k); continue
    raw=base64.b64decode(p["data"]); a=["-f","s16le","-ar","24000","-ac","1"] if "pcm" in p["mimeType"].lower() or "l16" in p["mimeType"].lower() else []
    subprocess.run(["ffmpeg","-y","-v","error",*a,"-i","-","-af","loudnorm=I=-17","-ar","44100","-b:a","80k",f],input=raw,check=True); print("ok",k,len(t))
