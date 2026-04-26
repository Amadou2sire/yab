import os
import sys
import subprocess

# --- AUTOMATIC VENV ACTIVATION ---
def activate_venv():
    # Detect the correct python path inside venv (Windows: Scripts, Linux/Mac: bin)
    venv_python = os.path.join(os.path.dirname(__file__), "venv", "Scripts", "python.exe")
    if not os.path.exists(venv_python):
        venv_python = os.path.join(os.path.dirname(__file__), "venv", "bin", "python")

    # If we are not already running from the venv, restart with the venv's python
    if os.path.exists(venv_python) and sys.executable != venv_python:
        print(f"🔄 Redémarrage avec l'environnement virtuel : {venv_python}")
        try:
            # Restart the script using the venv's python interpreter
            os.execv(venv_python, [venv_python] + sys.argv)
        except Exception:
            # Fallback for environments where execv might not work as expected
            subprocess.call([venv_python] + sys.argv)
            sys.exit()

if __name__ == "__main__":
    activate_venv()
    
    import uvicorn
    # Ajoute le dossier "backend" au chemin Python pour trouver le module "app"
    backend_path = os.path.join(os.path.dirname(__file__), "backend")
    sys.path.insert(0, backend_path)
    
    print("🚀 Démarrage du serveur YAB GIPA API...")
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
