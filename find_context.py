
import re

try:
    with open('sheets.html', 'r', encoding='utf-8') as f:
        content = f.read()
    
    keyword = "WIDYAISWARA"
    
    for m in re.finditer(re.escape(keyword), content):
        start = max(0, m.start() - 200)
        end = min(len(content), m.end() + 200)
        print(f"Match found at {m.start()}:")
        print(content[start:end])
        print("-" * 50)
            
except Exception as e:
    print(e)
