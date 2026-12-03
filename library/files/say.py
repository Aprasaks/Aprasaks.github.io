# DECHIVE 자료실 · 파이썬 코드에서 Kokoro 목소리 쓰기
# 모델을 한 번만 불러 두고, 문장을 넣을 때마다 wav 파일을 만듭니다.
# 사용법: python say.py "읽힐 영어 문장" [목소리] [속도]
# 예시:   python say.py "Hello there." bf_emma 0.9
import sys
import wave

import numpy as np
from mlx_audio.tts.utils import load_model

MODEL_ID = "mlx-community/Kokoro-82M-bf16"
SAMPLE_RATE = 24000  # Kokoro는 24kHz 음성을 만듭니다

model = load_model(MODEL_ID)  # 처음 한 번만 오래 걸립니다


def say(text, voice="af_heart", speed=1.0, out="out.wav"):
    """text를 voice 목소리로 읽어 out 파일(wav)로 저장합니다."""
    chunks = [
        np.asarray(r.audio, dtype=np.float32)
        for r in model.generate(text=text, voice=voice, speed=speed, lang_code=voice[0])
    ]
    audio = np.concatenate(chunks)
    pcm = (np.clip(audio, -1, 1) * 32767).astype("<i2").tobytes()
    with wave.open(out, "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(SAMPLE_RATE)
        f.writeframes(pcm)
    return out


if __name__ == "__main__":
    text = sys.argv[1] if len(sys.argv) > 1 else "Hello. This voice runs on my Mac."
    voice = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
    speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
    print("저장:", say(text, voice, speed))
