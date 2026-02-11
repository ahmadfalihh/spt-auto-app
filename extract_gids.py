
import re

with open('sheets.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Pattern for sheet metadata in bootstrapData
# Often [gid, "Name", ...]
# gid is usually a number (can be large)
# Matches [123456, "Sheet 1", ...
matches = re.findall(r'\[(\d+),"([^"]+)",', content)

print("Found potential sheets (GID, Name):")
unique_sheets = set()
for m in matches:
    gid, name = m
    if name not in unique_sheets:
        # Filter out obvious non-sheet names if possible, but let's print all
        # A good sheet name usually doesn't contain crazy JSON chars
        if len(name) < 50:
            print(f"{gid},{name}")
            unique_sheets.add(name)

# Also try another pattern: ["Name", gid, ...] -> uncommon but possible
matches2 = re.findall(r'\["([^"]+)",(\d+),', content)
for m in matches2:
    name, gid = m
    if name not in unique_sheets and len(name) < 50:
        print(f"{gid},{name}")
        unique_sheets.add(name)
