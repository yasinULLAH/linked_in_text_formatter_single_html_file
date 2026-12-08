import os
import runpy

ROOT = os.path.dirname(os.path.abspath(__file__))
# The real builder lives in ./scripts but must build the app in ROOT.
os.environ["PWA_PROJECT_DIR"] = ROOT
os.chdir(ROOT)
runpy.run_path(os.path.join(ROOT, "scripts", "build-pwa.py"), run_name="__main__")
