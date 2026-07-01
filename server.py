import http.server
import socketserver
import webbrowser
import socket

def get_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

ip_address = get_ip()

print("=" * 60)
print("       SERVER LOKAL LABORATORIUM VIRTUAL SD")
print("=" * 60)
print(f"Server berhasil dijalankan!")
print(f"-> Di komputer ini, buka: http://localhost:{PORT}")
print(f"-> Di perangkat lain (HP/Tablet yang satu Wi-Fi), buka:")
print(f"   http://{ip_address}:{PORT}")
print("=" * 60)
print("Tekan tombol Ctrl+C di jendela ini untuk mematikan server.")
print("=" * 60)

# Buka browser secara otomatis
webbrowser.open(f"http://localhost:{PORT}/index.html")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")
