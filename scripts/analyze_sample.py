"""Simple Python helper script that simulates analyzing a repo file."""
import os
import json

def find_large_files(root, limit=5):
    out=[]
    for dirpath, dirs, files in os.walk(root):
        for f in files:
            p = os.path.join(dirpath, f)
            try:
                size = os.path.getsize(p)
                if size > 1024*10:
                    out.append((p, size))
            except FileNotFoundError:
                continue
    out.sort(key=lambda x: x[1], reverse=True)
    return out[:limit]

if __name__ == '__main__':
    import sys
    root = sys.argv[1] if len(sys.argv)>1 else '.'
    print(json.dumps(find_large_files(root)))
