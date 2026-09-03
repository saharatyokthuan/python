#!/usr/bin/env python3
"""
check_progress.py — ตรวจสอบความคืบหน้าของผู้เรียน Python
"""

import json
import re
from pathlib import Path
from typing import Dict, Set, List, Tuple


# ============================================================
# 1. อ่านข้อมูลจาก data.js
# ============================================================

def parse_data_js(filepath: str = "js/data.js") -> Dict:
    """อ่านและแปลงข้อมูลจาก data.js ให้เป็น Python dict"""
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    # ดึงข้อมูลระหว่าง const COURSE = ... ;
    match = re.search(r'const COURSE\s*=\s*(\{.*?\});\s*$', content, re.DOTALL)
    if not match:
        raise ValueError("ไม่พบข้อมูล COURSE ใน data.js")
    
    js_data = match.group(1)
    
    # ทำความสะอาดให้เป็น JSON
    js_data = re.sub(r'//.*?$', '', js_data, flags=re.MULTILINE)
    js_data = re.sub(r"'", '"', js_data)
    js_data = re.sub(r',\s*([}\]])', r'\1', js_data)
    
    return eval(js_data)


# ============================================================
# 2. อ่านความคืบหน้า
# ============================================================

def get_progress_from_file(filepath: str = "progress.json") -> Set[str]:
    """อ่านความคืบหน้าจากไฟล์ JSON"""
    path = Path(filepath)
    if not path.exists():
        return set()
    
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
            if isinstance(data, list):
                return set(data)
            return set()
    except (json.JSONDecodeError, TypeError):
        return set()


def get_progress_from_browser() -> Set[str]:
    """อ่านจาก localStorage ผ่าน selenium"""
    try:
        from selenium import webdriver
        from selenium.webdriver.chrome.options import Options
        
        options = Options()
        options.add_argument("--headless")
        driver = webdriver.Chrome(options=options)
        
        index_path = Path("index.html").absolute()
        driver.get(f"file://{index_path}")
        driver.implicitly_wait(2)
        
        progress = driver.execute_script(
            "return localStorage.getItem('py-course-progress')"
        )
        driver.quit()
        
        if progress:
            return set(json.loads(progress))
        return set()
        
    except ImportError:
        print("⚠️ ต้องการ selenium: pip install selenium")
        return set()
    except Exception as e:
        print(f"⚠️ ไม่สามารถอ่านจากเบราว์เซอร์: {e}")
        return set()


# ============================================================
# 3. วิเคราะห์
# ============================================================

def analyze_progress(course: Dict, completed: Set[str]) -> Dict:
    """วิเคราะห์ความคืบหน้า"""
    phases = []
    total = 0
    done = 0
    
    for phase in course.get("phases", []):
        phase_name = phase.get("name", "Unknown")
        phase_lessons = []
        phase_total = 0
        phase_done = 0
        
        for chapter in phase.get("chapters", []):
            for lesson in chapter.get("lessons", []):
                lesson_id = lesson.get("id", "")
                phase_total += 1
                is_done = lesson_id in completed
                if is_done:
                    phase_done += 1
                
                phase_lessons.append({
                    "id": lesson_id,
                    "title": lesson.get("title", ""),
                    "done": is_done
                })
        
        total += phase_total
        done += phase_done
        phases.append({
            "name": phase_name,
            "total": phase_total,
            "done": phase_done,
            "percent": (phase_done / phase_total * 100) if phase_total > 0 else 0,
            "lessons": phase_lessons
        })
    
    percent = (done / total * 100) if total > 0 else 0
    
    status = (
        "🎉 สำเร็จแล้ว!" if percent == 100 else
        "🔥 ใกล้เสร็จแล้ว!" if percent >= 75 else
        "💪 ครึ่งทางแล้ว!" if percent >= 50 else
        "📚 เริ่มต้นได้ดี" if percent >= 25 else
        "🌱 เพิ่งเริ่มต้น"
    )
    
    return {
        "total": total,
        "done": done,
        "percent": percent,
        "status": status,
        "phases": phases
    }


# ============================================================
# 4. แสดงผล
# ============================================================

def print_report(result: Dict, show_remaining: bool = True):
    """แสดงรายงาน"""
    print("=" * 60)
    print("  🐍 รายงานความคืบหน้า — Python สำหรับผู้เริ่มต้น")
    print("=" * 60)
    
    print(f"\n📊 สถานะ: {result['status']}")
    print(f"📈 ความคืบหน้า: {result['done']} / {result['total']} บท")
    print(f"   ({result['percent']:.1f}%)\n")
    
    # กราฟแท่ง
    bar_len = 30
    filled = int(result['percent'] / 100 * bar_len)
    bar = "█" * filled + "░" * (bar_len - filled)
    print(f"   [{bar}] {result['percent']:.1f}%")
    
    print("\n" + "-" * 60)
    print("📚 รายละเอียดตามเฟส:")
    print("-" * 60)
    
    for phase in result["phases"]:
        pct = phase["percent"]
        bar = "█" * int(pct / 100 * 15) + "░" * (15 - int(pct / 100 * 15))
        icon = "✅" if pct == 100 else "🟡" if pct >= 50 else "🔴"
        print(f"  {icon} {phase['name'][:30]:<30} {phase['done']:>2}/{phase['total']:<2}  [{bar}] {pct:>4.0f}%")
    
    if show_remaining:
        remaining = []
        for phase in result["phases"]:
            for lesson in phase["lessons"]:
                if not lesson["done"]:
                    remaining.append(lesson)
        
        if remaining:
            print("\n" + "-" * 60)
            print(f"📝 บทเรียนที่ยังไม่ได้เรียน ({len(remaining)} บท):")
            print("-" * 60)
            for i, lesson in enumerate(remaining, 1):
                print(f"  {i:>2}. {lesson['id']} — {lesson['title']}")
        else:
            print("\n🎉 เรียนครบทุกบทแล้ว!")
    
    print("\n" + "=" * 60)


def export_csv(result: Dict, filename: str = "progress_report.csv"):
    """Export เป็น CSV"""
    import csv
    
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["Phase", "Lesson ID", "Title", "Status"])
        
        for phase in result["phases"]:
            for lesson in phase["lessons"]:
                writer.writerow([
                    phase["name"],
                    lesson["id"],
                    lesson["title"],
                    "✅" if lesson["done"] else "⬜"
                ])
    
    print(f"💾 Export CSV: {filename}")


# ============================================================
# 5. Main
# ============================================================

def main():
    """ฟังก์ชันหลัก"""
    print("🐍 กำลังตรวจสอบความคืบหน้า...\n")
    
    # อ่านข้อมูล
    try:
        course = parse_data_js()
        print(f"✅ อ่าน data.js สำเร็จ ({len(course.get('phases', []))} เฟส)")
    except Exception as e:
        print(f"❌ อ่าน data.js ไม่ได้: {e}")
        return
    
    # อ่านความคืบหน้า
    completed = get_progress_from_file()
    if not completed:
        print("⚠️ ไม่พบ progress.json จะพยายามอ่านจากเบราว์เซอร์...")
        completed = get_progress_from_browser()
    
    if completed:
        print(f"✅ พบข้อมูลความคืบหน้า: {len(completed)} บท")
    else:
        print("ℹ️ ยังไม่มีข้อมูล (เริ่มต้นใหม่)")
        completed = set()
    
    # วิเคราะห์และแสดงผล
    result = analyze_progress(course, completed)
    print_report(result, show_remaining=True)
    export_csv(result)
    
    # บันทึก JSON
    with open("progress_report.json", "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print("💾 Export JSON: progress_report.json")


if __name__ == "__main__":
    main()