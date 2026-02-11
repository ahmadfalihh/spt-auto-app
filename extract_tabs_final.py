
import re

try:
    with open('sheets.html', 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Pattern based on Step 392 output:
    # [21350203,"[0,0,\"1851006226\",[{\"1\":[[0,0,\"WIDYAISWARA\"],[
    # We want to capture 1851006226 (GID) and WIDYAISWARA (Name)
    # The JSON string is inside a larger JSON array, so quotes are escaped as \" in HTML source?
    # Actually step 392 output shows \" in the output.
    
    # Let's try to match the inner JSON structure string.
    # Note: The content might be double escaped.
    
    pattern = r'\[0,0,\\"(\d+)\\",\[\{\\"1\\":\[\[0,0,\\"([^\\"]+)\\"'
    
    matches = re.findall(pattern, content)
    
    print(f"Found {len(matches)} tabs:")
    for gid, name in matches:
        print(f"GID: {gid}, Name: {name}")

except Exception as e:
    print(e)
