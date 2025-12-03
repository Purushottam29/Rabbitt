import subprocess
import sys

def test_ollama():
    print("Testing Ollama connection...")
    try:
        process = subprocess.Popen(
            ["ollama", "run", "llama3.1:8b"],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        prompt = "Return a JSON object with a key 'message' and value 'hello'."
        stdout, stderr = process.communicate(prompt, timeout=30)
        
        print(f"STDOUT: {stdout}")
        print(f"STDERR: {stderr}")
        
        if process.returncode != 0:
            print(f"Process failed with return code {process.returncode}")
            
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    test_ollama()
