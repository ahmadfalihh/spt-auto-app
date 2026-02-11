
import urllib.request
import time
import socket

# Set timeout for socket operations
socket.setdefaulttimeout(30)

tabs = [
    {"name": "UMPEG", "gid": "848482578"},
    {"name": "SUNGRAM", "gid": "1227243104"},
    {"name": "KEUANGAN", "gid": "678247903"},
    {"name": "MANAJERIAL", "gid": "1051309341"},
    {"name": "TEKNIS", "gid": "601539091"},
    {"name": "FUNGSIONAL", "gid": "728643280"},
    {"name": "PPK", "gid": "472780981"},
    {"name": "WIDYAISWARA", "gid": "1851006226"}
]

base_url = "https://docs.google.com/spreadsheets/d/1kh4tipxpPjzijnSPLPBUhntljSouCQiu/export?format=csv&gid="

for t in tabs:
    url = base_url + t["gid"]
    filename = f"personnel_{t['name']}.csv"
    print(f"Downloading {t['name']} to {filename}...")
    try:
        urllib.request.urlretrieve(url, filename)
        print("Done.")
    except Exception as e:
        print(f"Failed to download {t['name']}: {e}")
    time.sleep(1)
