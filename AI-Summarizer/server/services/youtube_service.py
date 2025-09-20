import re
import os
from youtube_transcript_api import YouTubeTranscriptApi, TranscriptsDisabled, NoTranscriptFound
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-2.5-flash")

def extract_video_id(url: str) -> str:
    match = re.search(r"(?:v=|youtu\.be/)([a-zA-Z0-9_-]{11})", url)
    if not match:
        raise ValueError("Invalid YouTube URL")
    return match.group(1)

def get_transcript(video_id: str) -> str:
    try:
        ytt_api = YouTubeTranscriptApi()
        fetched = ytt_api.fetch(video_id)  # new API
        raw = fetched.to_raw_data()        # list of dicts
        return " ".join(entry["text"] for entry in raw)
    except TranscriptsDisabled:
        raise ValueError("This video has transcripts disabled.")
    except NoTranscriptFound:
        raise ValueError("No transcript found for this video.")
    except Exception as e:
        raise ValueError(f"Transcript error: {e}")


def summarize_youtube(url: str) -> str:
    video_id = extract_video_id(url)
    transcript_text = get_transcript(video_id)
    prompt = f"Summarize the following YouTube transcript:\n\n{transcript_text}"
    response = model.generate_content(
    f"Summarize the following YouTube transcript:\n\n{transcript_text}")
                                                                        
    return response.text.strip()


