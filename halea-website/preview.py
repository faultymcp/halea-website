"""Preview the Halea site locally. Double-click preview-windows.bat or preview-mac.command to run this."""
import http.server, os, socket, socketserver, webbrowser, threading, time

os.chdir(os.path.dirname(os.path.abspath(__file__)))  # always serve THIS folder

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # never let the browser reuse old copies of the files
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()
    def log_message(self, *args):
        pass

def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]

port = free_port()
url = "http://localhost:%d/?v=%d" % (port, int(time.time()))
with socketserver.TCPServer(("127.0.0.1", port), NoCache) as httpd:
    print("Halea preview: " + url)
    print("Serving: " + os.getcwd())
    print("Close this window to stop.")
    threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    httpd.serve_forever()
