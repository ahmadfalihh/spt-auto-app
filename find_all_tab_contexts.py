
import re

try:
    with open('sheets.html', 'r', encoding='utf-8') as f:
        content = f.read()
    
    tabs = ["UMPEG", "SUNGRAM", "KEUANGAN", "MANAJERIAL", "TEKNIS", "FUNGSIONAL", "PPK", "WIDYAISWARA"]
    
    for tab in tabs:
        found = False
        for m in re.finditer(re.escape(tab), content):
            start = max(0, m.start() - 200)
            end = min(len(content), m.end() + 200)
            context = content[start:end]
            # Simple heuristic to identify JSON context: lots of brackets/quotes, few tags
            if 'div class' not in context: 
                 print(f"Match found for {tab} at {m.start()}:")
                 print(context)
                 print("-" * 50)
                 found = True
        
        if not found:
            print(f"No JSON context found for {tab}")

except Exception as e:
    print(e)
