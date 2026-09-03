/* ทุกเนื้อหาของคอร์สอยู่ที่นี่ — เพิ่ม/แก้บทเรียนได้โดยไม่ต้องแตะไฟล์อื่น */
const COURSE = [
{
  phase: "เฟส 1", title: "พื้นฐานที่ต้องแน่น", icon: "🌱",
  lessons: [
    { id:"1.1", title:"ตัวแปรและชนิดข้อมูล",
      desc:"Python ไม่ต้องประกาศชนิด แค่กำหนดค่าก็รู้ชนิดเอง ใช้ type() ตรวจสอบได้",
      code:`name = "สมชาย"      # str  ข้อความ
age  = 25            # int  จำนวนเต็ม
gpa  = 3.75          # float ทศนิยม
ok   = True          # bool  จริง/เท็จ

print(type(name), type(age), type(gpa), type(ok))`,
      out:`<class 'str'> <class 'int'> <class 'float'> <class 'bool'>`,
      ex:"สร้างตัวแปรเก็บข้อมูลตัวเอง 4 ชนิด แล้ว print ออกมาทั้งหมด" },

    { id:"1.2", title:"รับ-แสดงผล (input / f-string)",
      desc:"input() คืนค่าเป็น str เสมอ ต้องแปลงชนิดก่อนคำนวณ · f-string จัดรูปแบบด้วย :.1f หรือ :,.2f",
      code:`tem_c = float(input("กรุณาใส่อุณหภูมิ (°C): "))
tem_f = (tem_c * 9/5) + 32
print(f"{tem_c:.1f}°C = {tem_f:.1f}°F")`,
      out:`กรุณาใส่อุณหภูมิ (°C): 36.5
36.5°C = 97.7°F`,
      ex:"รับส่วนสูง (ซม.) และน้ำหนัก (กก.) คำนวณ BMI แสดงทศนิยม 2 ตำแหน่ง" },

    { id:"1.3", title:"ตัวดำเนินการทางคณิตศาสตร์",
      desc:"// หารปัดลง · % เศษเหลือ · ** ยกกำลัง · min()/max() จำกัดค่า",
      code:`salary = float(input("กรุณาใส่เงินเดือน (บาท): "))
insurance  = min(salary * 0.05, 750)   # 5% แต่ไม่เกิน 750
net_salary = salary - insurance

print(f"{'เงินเดือนรวม':<12}: {salary:>12,.2f} บาท")
print(f"{'ประกันสังคม':<12}: {insurance:>12,.2f} บาท")
print(f"{'เงินสุทธิ':<12}: {net_salary:>12,.2f} บาท")`,
      out:`กรุณาใส่เงินเดือน (บาท): 20000
เงินเดือนรวม :    20,000.00 บาท
ประกันสังคม  :       750.00 บาท
เงินสุทธิ    :    19,250.00 บาท`,
      ex:"รับจำนวนวินาที แปลงเป็นรูปแบบ ชม:นาที:วินาที ด้วย // และ %" }
  ]
},
{
  phase: "เฟส 2", title: "เงื่อนไข (Conditions)", icon: "🔀",
  lessons: [
    { id:"2.1", title:"if / elif / else",
      desc:"Python ใช้ย่อหน้า (indent) 4 ช่องแทนวงเล็บปีกกา · elif ตรวจทีละข้อจากบนลงล่าง เจอจริงข้อแรกแล้วหยุด",
      code:`score = float(input("คะแนน (0-100): "))

if   score >= 80: grade = "A"
elif score >= 70: grade = "B"
elif score >= 60: grade = "C"
elif score >= 50: grade = "D"
else:             grade = "F"

print(f"คะแนน {score:.1f} → เกรด {grade}")`,
      out:`คะแนน (0-100): 75
คะแนน 75.0 → เกรด B`,
      ex:"รับอายุ แล้วบอกช่วงวัย: <13 เด็ก, 13-19 วัยรุ่น, 20-59 ผู้ใหญ่, 60+ ผู้สูงอายุ" },

    { id:"2.2", title:"ตัวดำเนินการตรรกะ",
      desc:"and ต้องจริงทั้งคู่ · or จริงข้อเดียวพอ · not กลับค่า · in ตรวจว่ามีอยู่ในชุดข้อมูลไหม",
      code:`age    = 20
income = 15000

if age >= 18 and income >= 10000:
    print("✅ ผ่านเกณฑ์สมัครบัตรเครดิต")
else:
    print("❌ ไม่ผ่านเกณฑ์")

day = "เสาร์"
print("วันหยุด!" if day in ("เสาร์", "อาทิตย์") else "วันทำงาน")`,
      out:`✅ ผ่านเกณฑ์สมัครบัตรเครดิต
วันหยุด!`,
      ex:"ตรวจรหัสผ่าน: ต้องยาว >= 8 ตัว และมีตัวเลขอย่างน้อย 1 ตัว" },

    { id:"2.3", title:"เขียนเงื่อนไขให้สั้นลง",
      desc:"ternary เขียน if-else ในบรรทัดเดียว · min()/max() แทนเงื่อนไข 'ไม่เกิน / ไม่ต่ำกว่า'",
      code:`# แบบยาว
bonus = 800
if bonus < 1000:
    bonus = 1000

# แบบสั้น — ได้ผลเหมือนกัน
bonus = max(800, 1000)          # โบนัสขั้นต่ำ 1,000
fee   = min(price * 0.03, 50)   # ค่าธรรมเนียมไม่เกิน 50

status = "ผ่าน" if score >= 50 else "ไม่ผ่าน"`,
      out:`bonus = 1000
status = 'ผ่าน'`,
      ex:"คิดค่าส่ง 3% ของราคาสินค้า ขั้นต่ำ 20 บาท สูงสุด 100 บาท (ใช้ min กับ max ร่วมกัน)" }
  ]
},
{
  phase: "เฟส 3", title: "การวนซ้ำ (Loops)", icon: "🔁",
  lessons: [
    { id:"3.1", title:"for loop และ range()",
      desc:"range(start, stop, step) — stop ไม่ถูกนับรวม · enumerate() ให้ทั้งลำดับและค่า",
      code:`for i in range(1, 6):
    print(f"5 x {i} = {5*i}")

fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"]
for i, f in enumerate(fruits, start=1):
    print(f"{i}. {f}")`,
      out:`5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
1. แอปเปิ้ล
2. กล้วย
3. ส้ม`,
      ex:"พิมพ์สูตรคูณแม่ 2-12 ให้ครบ โดยใช้ for ซ้อน for" },

    { id:"3.2", title:"while loop",
      desc:"ใช้เมื่อยังไม่รู้จำนวนรอบล่วงหน้า · ต้องมีทางออกเสมอ ไม่งั้นวนไม่จบ",
      code:`total = 0
while True:
    line = input("ใส่ราคา (Enter เพื่อจบ): ")
    if line == "":
        break
    total += float(line)

print(f"ยอดรวม {total:,.2f} บาท")`,
      out:`ใส่ราคา (Enter เพื่อจบ): 120
ใส่ราคา (Enter เพื่อจบ): 85.50
ใส่ราคา (Enter เพื่อจบ):
ยอดรวม 205.50 บาท`,
      ex:"เกมทายเลข 1-100 สุ่มด้วย random.randint() บอกใบ้ 'สูงไป/ต่ำไป' จนกว่าจะถูก" },

    { id:"3.3", title:"break / continue / else",
      desc:"break ออกจากลูปทันที · continue ข้ามรอบนี้ · for...else ทำงานเมื่อวนจบโดยไม่เจอ break",
      code:`for n in range(1, 11):
    if n % 2 == 0:
        continue          # ข้ามเลขคู่
    if n > 7:
        break             # หยุดเมื่อเกิน 7
    print(n, end=" ")

print()
for x in [4, 6, 8]:
    if x % 2:
        break
else:
    print("ทุกตัวเป็นเลขคู่")`,
      out:`1 3 5 7
ทุกตัวเป็นเลขคู่`,
      ex:"หาจำนวนเฉพาะ (prime) ทั้งหมดตั้งแต่ 2 ถึง 50" }
  ]
},
{
  phase: "เฟส 4", title: "ฟังก์ชัน (Functions)", icon: "🧩",
  lessons: [
    { id:"4.1", title:"สร้างฟังก์ชันด้วย def",
      desc:"เขียนครั้งเดียว เรียกใช้ได้ตลอด · return ส่งค่ากลับ ถ้าไม่มีจะได้ None",
      code:`def calc_net_salary(salary):
    """คำนวณเงินเดือนสุทธิหลังหักประกันสังคม"""
    insurance = min(salary * 0.05, 750)
    return salary - insurance, insurance

net, ins = calc_net_salary(20000)
print(f"สุทธิ {net:,.2f} | หัก {ins:,.2f}")`,
      out:`สุทธิ 19,250.00 | หัก 750.00`,
      ex:"เขียนฟังก์ชัน c_to_f(c) และ f_to_c(f) แปลงอุณหภูมิสองทาง" },

    { id:"4.2", title:"พารามิเตอร์และค่า default",
      desc:"ค่า default ต้องอยู่ท้ายเสมอ · *args รับหลายค่า · **kwargs รับแบบ key=value",
      code:`def greet(name, prefix="คุณ", excited=False):
    mark = "!" if excited else ""
    return f"สวัสดี {prefix}{name}{mark}"

print(greet("สมชาย"))
print(greet("มาลี", prefix="ดร.", excited=True))

def total(*prices):
    return sum(prices)
print(total(100, 250, 80))`,
      out:`สวัสดี คุณสมชาย
สวัสดี ดร.มาลี!
430`,
      ex:"สร้างฟังก์ชัน order() ที่รับชื่อเมนู จำนวน (default 1) และขนาด (default 'M')" },

    { id:"4.3", title:"ขอบเขตตัวแปร (Scope)",
      desc:"ตัวแปรในฟังก์ชันเป็น local เห็นเฉพาะข้างใน · หลีกเลี่ยง global ให้ใช้ return แทน",
      code:`count = 0                # global

def add_bad():
    global count         # ❌ หลีกเลี่ยง
    count += 1

def add_good(c):
    return c + 1         # ✅ แนะนำ

count = add_good(count)
print(count)`,
      out:`1`,
      ex:"เขียนฟังก์ชันคำนวณสถิติ (min, max, avg) จากลิสต์ตัวเลข คืนค่าเป็น tuple" }
  ]
},
{
  phase: "เฟส 5", title: "โครงสร้างข้อมูล", icon: "📦",
  lessons: [
    { id:"5.1", title:"List — ลิสต์",
      desc:"เก็บหลายค่า เรียงลำดับ แก้ไขได้ · index เริ่มที่ 0 · -1 คือตัวสุดท้าย",
      code:`scores = [85, 92, 78, 95, 60]

scores.append(88)            # เพิ่มท้าย
scores.sort(reverse=True)    # เรียงมาก→น้อย
print(scores)
print("สูงสุด:", max(scores), "| เฉลี่ย:", sum(scores)/len(scores))
print("3 อันดับแรก:", scores[:3])

passed = [s for s in scores if s >= 80]   # list comprehension
print("ผ่าน 80+:", passed)`,
      out:`[95, 92, 88, 85, 78, 60]
สูงสุด: 95 | เฉลี่ย: 83.0
3 อันดับแรก: [95, 92, 88]
ผ่าน 80+: [95, 92, 88, 85]`,
      ex:"รับคะแนน 5 คน หาค่าเฉลี่ย และบอกว่าใครได้สูงกว่าค่าเฉลี่ย" },

    { id:"5.2", title:"Dictionary — พจนานุกรม",
      desc:"เก็บแบบ key: value · ค้นด้วย key เร็วมาก · .get() ปลอดภัยกว่าเข้าถึงตรงๆ",
      code:`student = {"name": "สมชาย", "age": 20, "gpa": 3.75}

print(student["name"])
print(student.get("phone", "ไม่มีข้อมูล"))

student["major"] = "วิศวกรรม"
for k, v in student.items():
    print(f"  {k:8}: {v}")`,
      out:`สมชาย
ไม่มีข้อมูล
  name    : สมชาย
  age     : 20
  gpa     : 3.75
  major   : วิศวกรรม`,
      ex:"สร้างระบบนับคำ: รับข้อความ นับว่าแต่ละคำปรากฏกี่ครั้ง เก็บใน dict" },

    { id:"5.3", title:"Tuple & Set",
      desc:"Tuple แก้ไขไม่ได้ เหมาะกับข้อมูลคงที่ · Set ไม่มีค่าซ้ำ ใช้ตัดข้อมูลซ้ำได้เร็ว",
      code:`point = (13.75, 100.50)      # tuple — พิกัดกรุงเทพ
lat, lon = point             # unpacking

nums = [1, 2, 2, 3, 3, 3, 4]
unique = set(nums)
print(unique, "| จำนวนไม่ซ้ำ:", len(unique))

a, b = {1,2,3}, {3,4,5}
print("ร่วม:", a & b, "| รวม:", a | b, "| ต่าง:", a - b)`,
      out:`{1, 2, 3, 4} | จำนวนไม่ซ้ำ: 4
ร่วม: {3} | รวม: {1, 2, 3, 4, 5} | ต่าง: {1, 2}`,
      ex:"รับรายชื่อนักเรียนสองห้อง หาคนที่ชื่อซ้ำกันทั้งสองห้อง" }
  ]
},
{
  phase: "เฟส 6", title: "งานจริง — Error, File, Module", icon: "🛠",
  lessons: [
    { id:"6.1", title:"จัดการข้อผิดพลาด (try/except)",
      desc:"ดักจับ error ไม่ให้โปรแกรมพัง · ระบุชนิด error เสมอ อย่าใช้ except เปล่าๆ",
      code:`while True:
    try:
        age = int(input("อายุ: "))
        if age < 0:
            raise ValueError("อายุติดลบไม่ได้")
        break
    except ValueError as e:
        print(f"❌ ข้อมูลไม่ถูกต้อง: {e}")
    finally:
        pass   # ทำงานเสมอ ไม่ว่าจะ error หรือไม่

print(f"✅ บันทึกอายุ {age} ปี")`,
      out:`อายุ: abc
❌ ข้อมูลไม่ถูกต้อง: invalid literal for int()...
อายุ: 25
✅ บันทึกอายุ 25 ปี`,
      ex:"ทำฟังก์ชัน safe_divide(a, b) ที่ดัก ZeroDivisionError และคืน None แทน" },

    { id:"6.2", title:"อ่าน-เขียนไฟล์",
      desc:"ใช้ with open() เสมอ — ปิดไฟล์ให้อัตโนมัติ · encoding='utf-8' สำหรับภาษาไทย",
      code:`# เขียนไฟล์
with open("data.txt", "w", encoding="utf-8") as f:
    f.write("สมชาย,20\\nมาลี,22\\n")

# อ่านไฟล์
with open("data.txt", encoding="utf-8") as f:
    for line in f:
        name, age = line.strip().split(",")
        print(f"{name} อายุ {age} ปี")

# JSON
import json
with open("s.json", "w", encoding="utf-8") as f:
    json.dump({"name": "สมชาย"}, f, ensure_ascii=False, indent=2)`,
      out:`สมชาย อายุ 20 ปี
มาลี อายุ 22 ปี`,
      ex:"เขียนโปรแกรมบันทึกรายรับ-รายจ่ายลงไฟล์ CSV แล้วอ่านกลับมาสรุปยอด" },

    { id:"6.3", title:"โมดูลและแพ็กเกจ",
      desc:"แยกโค้ดเป็นไฟล์ย่อย · import ใช้ซ้ำได้ · __name__ == '__main__' แยกโหมดรัน/นำเข้า",
      code:`# utils.py
def calc_net_salary(salary):
    return salary - min(salary * 0.05, 750)

if __name__ == "__main__":
    print(calc_net_salary(20000))   # รันเทสเฉพาะตอนเปิดไฟล์นี้ตรงๆ

# main.py
from utils import calc_net_salary
import math, random, datetime

print(calc_net_salary(30000))
print(math.sqrt(16), random.randint(1,6))
print(datetime.date.today())`,
      out:`29250.0
4.0 3
2026-09-03`,
      ex:"สร้างโมดูล mymath.py รวมฟังก์ชันคำนวณพื้นที่รูปทรงต่างๆ แล้ว import มาใช้" }
  ]
},
{
  phase: "เฟส 7", title: "OOP & โปรเจกต์รวม", icon: "🏆",
  lessons: [
    { id:"7.1", title:"Class และ Object",
      desc:"__init__ คือตัวสร้าง · self อ้างถึงตัวออบเจกต์เอง · __str__ กำหนดผลลัพธ์เวลา print",
      code:`class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def net_salary(self):
        return self.salary - min(self.salary * 0.05, 750)

    def __str__(self):
        return f"{self.name}: {self.net_salary():,.2f} บาท"

e = Employee("สมชาย", 20000)
print(e)`,
      out:`สมชาย: 19,250.00 บาท`,
      ex:"สร้างคลาส BankAccount มี deposit(), withdraw() และกันไม่ให้ถอนเกินยอด" },

    { id:"7.2", title:"การสืบทอด (Inheritance)",
      desc:"คลาสลูกได้ทุกอย่างจากแม่ · super() เรียกเมธอดแม่ · override เขียนทับพฤติกรรมเดิม",
      code:`class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def net_salary(self):                 # override
        return super().net_salary() + self.bonus

team = [Employee("สมชาย", 20000), Manager("มาลี", 45000, 10000)]
for p in team:
    print(p)                              # polymorphism`,
      out:`สมชาย: 19,250.00 บาท
มาลี: 54,250.00 บาท`,
      ex:"สร้างคลาส Shape แล้วให้ Circle, Rectangle สืบทอดและ override เมธอด area()" },

    { id:"7.3", title:"โปรเจกต์รวม — ระบบจัดการร้านค้า",
      desc:"รวมทุกอย่างที่เรียนมา: class, list, dict, ไฟล์, try/except, ฟังก์ชัน",
      code:`import json

class Shop:
    def __init__(self, file="stock.json"):
        self.file = file
        try:
            with open(file, encoding="utf-8") as f:
                self.items = json.load(f)
        except FileNotFoundError:
            self.items = {}

    def add(self, name, price, qty):
        self.items[name] = {"price": price, "qty": qty}
        self.save()

    def total_value(self):
        return sum(i["price"] * i["qty"] for i in self.items.values())

    def report(self):
        print(f"{'สินค้า':<14}{'ราคา':>10}{'คงเหลือ':>10}")
        print("-" * 34)
        for n, i in self.items.items():
            print(f"{n:<14}{i['price']:>10,.2f}{i['qty']:>10}")
        print("-" * 34)
        print(f"{'มูลค่ารวม':<14}{self.total_value():>20,.2f}")

    def save(self):
        with open(self.file, "w", encoding="utf-8") as f:
            json.dump(self.items, f, ensure_ascii=False, indent=2)

shop = Shop()
shop.add("กาแฟ", 45, 30)
shop.add("ขนมปัง", 25, 50)
shop.report()`,
      out:`สินค้า              ราคา   คงเหลือ
----------------------------------
กาแฟ              45.00        30
ขนมปัง            25.00        50
----------------------------------
มูลค่ารวม                  2,600.00`,
      ex:"เพิ่มฟีเจอร์: ขายสินค้า (ลด qty), เตือนเมื่อของใกล้หมด (< 5 ชิ้น), สรุปยอดขายรายวัน" }
  ]
}
];