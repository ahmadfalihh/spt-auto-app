
import csv
import glob
import json
import os

files = glob.glob("personnel_*.csv")
all_data = []

print(f"Found {len(files)} CSV files.")

for f in files:
    # Extract tab name from filename
    # personnel_UMPEG.csv -> UMPEG
    base = os.path.basename(f)
    tab_name = base.replace("personnel_", "").replace(".csv", "")
    
    print(f"Processing {tab_name}...")
    
    try:
        with open(f, 'r', encoding='utf-8') as csvfile:
            reader = csv.reader(csvfile)
            start_reading = False
            
            for row in reader:
                if not row: continue
                
                # Check for header
                # Allow flexible matching for "NO" and "NAMA" in first columns
                if len(row) >= 2 and "NO" in row[0].upper() and "NAMA" in row[1].upper():
                    start_reading = True
                    continue
                
                if start_reading:
                    if len(row) < 2: continue # At least Name is needed
                    
                    # Some rows might be empty or just footer
                    no = row[0].strip()
                    if not no and not row[1].strip(): continue
                    
                    # Handle cases where row has fewer columns than 5
                    nama = row[1].strip() if len(row) > 1 else ""
                    nip = row[2].strip() if len(row) > 2 else ""
                    pangkat = row[3].strip() if len(row) > 3 else ""
                    jabatan = row[4].strip() if len(row) > 4 else ""
                    
                    # Verify it's a data row (Nomor should be numeric or similar, or NAMA is present)
                    if not nama: continue

                    # Basic Pangkat Formatting: "IV/c - Pembina" -> "Pembina / (IV/c)" if user prefers?
                    # Original app had "Penata Tingkat I / (III/d)"
                    # CSV has "IV/c - Pembina Utama Muda"
                    # Let's clean it up to match convention: "Name (Code)" or "Name / (Code)"
                    # Regex for "CODE - NAME" -> "NAME (CODE)"
                    if " - " in pangkat:
                        parts = pangkat.split(" - ")
                        if len(parts) == 2:
                            # parts[0] is Code (IV/c), parts[1] is Name
                            pangkat = f"{parts[1]} ({parts[0]})"
                    
                    # NIP cleaning (remove spaces if user wants, but standard is with spaces. CSV has spaces: 1971... 200...)
                    # Jabatan cleaning
                    
                    entry = {
                        "nama": nama,
                        "nip": nip,
                        "pangkat": pangkat,
                        "jabatan": jabatan,
                        "bidang": tab_name
                    }
                    all_data.append(entry)
    except Exception as e:
        print(f"Error reading {f}: {e}")

# Write to JS file
js_content = f"window.PERSONNEL_DB = {json.dumps(all_data, indent=2)};"
output_path = "personnel_data.js"
with open(output_path, "w", encoding='utf-8') as f:
    f.write(js_content)

print(f"Combined {len(all_data)} records into {output_path}")
