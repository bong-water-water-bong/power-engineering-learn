#!/usr/bin/env bash
# Extract text from PanGlobal PDFs into plain text files for content migration.
# Usage: ./scripts/extract-pdfs.sh [output_dir]

set -euo pipefail

OUTPUT="${1:-./content-extracted}"
SOURCE="/home/bcloud/Code/power-engineering-study-materials"

echo "Extracting PDFs from: $SOURCE"
echo "Output directory: $OUTPUT"

mkdir -p "$OUTPUT"

# Process each PDF
find "$SOURCE" -name "*.pdf" | while read -r pdf; do
    # Determine output path relative to source
    rel="${pdf#$SOURCE/}"
    dir="$(dirname "$rel")"
    base="$(basename "$pdf" .pdf)"
    
    out_dir="$OUTPUT/$dir"
    mkdir -p "$out_dir"
    out_file="$out_dir/$base.txt"
    
    echo "  → $rel"
    
    # Extract text with layout preservation
    pdftotext -layout "$pdf" "$out_file" 2>/dev/null || {
        echo "    WARNING: Failed to extract $pdf"
    }
done

echo ""
echo "Done. Text files in: $OUTPUT"
echo "Count: $(find "$OUTPUT" -name "*.txt" | wc -l) files"
