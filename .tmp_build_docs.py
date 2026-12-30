from pathlib import Path
from subprocess import run
from lxml import etree as ET
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

ROOT = Path(__file__).parent
OUT = ROOT / "docs"
OUT.mkdir(exist_ok=True)

doc = Document()
sec = doc.sections[0]
sec.top_margin = sec.bottom_margin = Inches(.78)
sec.left_margin = sec.right_margin = Inches(.9)
styles = doc.styles
for name in ["Normal", "Title", "Heading 1", "Heading 2"]:
    styles[name].font.name = "Times New Roman"
styles["Normal"].font.size = Pt(11)
styles["Normal"].paragraph_format.space_after = Pt(6)
styles["Title"].font.size = Pt(22)
styles["Title"].font.bold = True
styles["Title"].font.color.rgb = RGBColor(37, 35, 50)
styles["Heading 1"].font.size = Pt(15)
styles["Heading 1"].font.color.rgb = RGBColor(37, 35, 50)
styles["Heading 2"].font.size = Pt(12)
styles["Heading 2"].font.color.rgb = RGBColor(37, 35, 50)

p = doc.add_paragraph(style="Title")
p.add_run("Interaction 2027\nProject documentation")
p = doc.add_paragraph("Current implementation and confirmed requirements, 29 December 2026")
p.style = "Subtitle"
doc.add_paragraph("Interaction 2027 is a student event website for the Department of Computer Science at Indira University, Pune. The public site now uses a playful campus festival design. Visitors can explore event themes and build an interactive interest pass. The 2027 programme, dates, fees, payment details, coordinators, and venue remain unconfirmed, so registration is closed.")

doc.add_heading("1. Project scope and status", 1)
t = doc.add_table(rows=1, cols=3)
t.alignment = WD_TABLE_ALIGNMENT.CENTER
t.style = "Table Grid"
for cell, title in zip(t.rows[0].cells, ["Area", "Current state", "Status"]): cell.text = title
for row in [
    ("Public website", "Festival styled home, Events, Contact, Registration, Schedule, and Team pages", "Implemented"),
    ("Interactive pass", "Visitors select interest stickers and see them added to a local pass", "Implemented"),
    ("Event explorer", "Visitors switch among four broad programme themes", "Implemented"),
    ("2027 registration", "Public form is unavailable; POST /api/registrations returns HTTP 503", "Awaiting confirmation"),
    ("Admin records", "Existing dashboard and registration read/approval routes remain in the codebase", "Existing implementation"),
]:
    cells = t.add_row().cells
    for cell, value in zip(cells, row): cell.text = value

doc.add_heading("2. Confirmed product rules", 1)
for item in [
    "Use Interaction 2027 as the public event name in place of YUVAAN.",
    "Use a campus festival look with colorful poster, ticket, and sticker details. The site should feel playful and interactive without a mini game.",
    "Do not present prior event names, dates, prices, payment instructions, coordinators, or venue details as confirmed for 2027.",
    "Keep registration closed until the 2027 programme, fees, payment information, and rules are confirmed.",
]: doc.add_paragraph(item, style="List Bullet")

doc.add_heading("3. Public experience", 1)
for heading, body in [
    ("Home /", "Festival poster hero, introduction, selectable interest stickers, a personal pass preview, event and registration status cards, and contact link."),
    ("Events /events", "Four clickable theme tabs: Tech & ideas, Words & debate, Art & performance, and Strategy & play. Examples are identified as coming from the previous programme."),
    ("Registration /register", "Clearly states registration is not open and explains which details remain pending. No payment or receipt upload control is shown."),
    ("Contact /contact", "Shows Indira University, Pune as the organizer location and states that 2027 coordinator and venue details will follow."),
    ("Schedule /schedule and Team /our-team", "Both routes give an explicit pending state instead of showing old schedule or team information as current."),
]:
    doc.add_heading(heading, 2)
    doc.add_paragraph(body)

doc.add_heading("4. Technical architecture", 1)
doc.add_paragraph("The application uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and custom CSS. Public pages live under app/. Shared navigation and footer are rendered by LayoutWrapper except on dashboard routes. The interactive interest pass and event explorer are client components with local React state; they do not save personal data.")
doc.add_paragraph("The existing server side uses Prisma 6 with PostgreSQL for registration and admin data. The GET /api/registrations endpoint continues to return paginated historical registrations for the admin dashboard. New POST submissions return HTTP 503 while Interaction 2027 registration is closed. The existing dashboard and approval flow were not redesigned as part of the public website work.")

doc.add_heading("5. Delivery status and next decisions", 1)
for item in [
    "Confirm the official 2027 event lineup, dates, rules, fees, payment recipient, venue, and coordinators.",
    "After confirmation, create the 2027 registration flow and update its server validation and payment instructions before reopening POST submissions.",
    "Replace or retire the previous edition rule book PDF before linking a 2027 rule book.",
    "Review the public pages on desktop and mobile in a browser before deployment; source checks do not confirm final rendered appearance.",
]: doc.add_paragraph(item, style="List Bullet")

footer = sec.footer.paragraphs[0]
footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
footer.add_run("Interaction 2027  •  Project documentation")
doc_path = OUT / "project-document.docx"
doc.save(doc_path)

# Flat OpenDocument slides are converted by LibreOffice to an editable PPTX.
ns = {
    "office":"urn:oasis:names:tc:opendocument:xmlns:office:1.0",
    "style":"urn:oasis:names:tc:opendocument:xmlns:style:1.0",
    "text":"urn:oasis:names:tc:opendocument:xmlns:text:1.0",
    "draw":"urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
    "presentation":"urn:oasis:names:tc:opendocument:xmlns:presentation:1.0",
    "fo":"urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
    "svg":"urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
}
def q(prefix,name): return "{%s}%s" % (ns[prefix],name)
def sub(parent,prefix,name,attrs=None):
    e=ET.SubElement(parent,q(prefix,name))
    for key,val in (attrs or {}).items(): e.set(q(*key.split(":")),str(val))
    return e
root=ET.Element(q("office","document"),nsmap=ns)
root.set(q("office","version"),"1.2")
root.set(q("office","mimetype"),"application/vnd.oasis.opendocument.presentation")
auto=sub(root,"office","automatic-styles")
layout=sub(auto,"style","page-layout",{"style:name":"pm1"})
sub(layout,"style","page-layout-properties",{"fo:page-width":"28cm","fo:page-height":"15.75cm","style:print-orientation":"landscape"})
graphic_colors={"cream":"#FFF8E8","ink":"#252332","yellow":"#FFDA69","blue":"#7CC7E9","pink":"#F4A4AF","green":"#B9D89F","white":"#FFFDF5","coral":"#F4876C"}
for name,color in graphic_colors.items():
    st=sub(auto,"style","style",{"style:name":"g_"+name,"style:family":"graphic"})
    sub(st,"style","graphic-properties",{"draw:fill":"solid","draw:fill-color":color,"draw:stroke":"none","fo:padding-left":"0.15cm","fo:padding-right":"0.15cm","fo:padding-top":"0.08cm","fo:padding-bottom":"0.08cm"})
for name,color,size,bold in [("title","#252332","43pt",True),("big","#252332","34pt",True),("body","#252332","17pt",False),("small","#252332","11pt",True),("white","#FFFDF5","17pt",False),("whitebig","#FFFDF5","40pt",True),("tag","#252332","13pt",True)]:
    st=sub(auto,"style","style",{"style:name":"p_"+name,"style:family":"paragraph"})
    sub(st,"style","paragraph-properties",{"fo:margin-top":"0cm","fo:margin-bottom":"0cm"})
    attrs={"fo:font-family":"Trebuchet MS","fo:font-size":size,"fo:color":color}
    if bold: attrs["fo:font-weight"]="bold"
    sub(st,"style","text-properties",attrs)
mst=sub(root,"office","master-styles")
sub(mst,"style","master-page",{"style:name":"Default","style:page-layout-name":"pm1"})
body=sub(root,"office","body")
pres=sub(body,"office","presentation")

def slide(name,bg):
    page=sub(pres,"draw","page",{"draw:name":name,"draw:master-page-name":"Default"})
    rect(page,0,0,28,15.75,bg)
    return page
def rect(page,x,y,w,h,color):
    return sub(page,"draw","rect",{"draw:style-name":"g_"+color,"svg:x":f"{x}cm","svg:y":f"{y}cm","svg:width":f"{w}cm","svg:height":f"{h}cm"})
def box(page,x,y,w,h,lines,style="body",fill="cream"):
    shape=rect(page,x,y,w,h,fill)
    for line in lines:
        p=sub(shape,"text","p",{"text:style-name":"p_"+style})
        p.text=line
    return shape

s=slide("01 Cover","yellow")
rect(s,18.6,1.0,7.6,12.7,"pink")
box(s,1.5,1.0,10,1,["INDIRA UNIVERSITY, PUNE"],"small","yellow")
box(s,1.5,3.2,17,6,["INTERACTION","2027"],"title","yellow")
box(s,1.5,10.3,15,2.4,["A playful campus festival for bright ideas,","new connections, and creative challenges."],"body","yellow")
box(s,19.3,4,6.7,5,["THINK","CREATE","CONNECT"],"big","pink")
box(s,1.5,14.4,15,.6,["PROJECT UPDATE  •  29 DECEMBER 2026"],"small","yellow")

s=slide("02 Experience","cream")
rect(s,0,0,28,1.1,"blue")
box(s,1.2,1.7,24,2,["A website made to explore"],"big","cream")
box(s,1.2,4.5,7.9,7.6,["POSTER STYLE","Warm colors, stickers,","tickets, and friendly","campus festival energy."],"body","yellow")
box(s,10.0,4.5,7.9,7.6,["INTEREST PASS","Visitors tap themes and","collect matching stamps","on a personal pass."],"body","pink")
box(s,18.8,4.5,7.9,7.6,["EVENT TABS","Visitors switch between","four broad programme","themes."],"body","blue")
box(s,1.2,13.8,25,.6,["Implemented across the public website; no mini game or account is required."],"small","cream")

s=slide("03 Public pages","blue")
box(s,1.2,1.4,24,2,["What visitors can do now"],"big","blue")
box(s,1.2,4.1,11.8,4.3,["HOME + EVENTS","Explore the festival story,","pick interest stickers, and","browse event themes."],"body","white")
box(s,14.0,4.1,11.8,4.3,["STATUS PAGES","Registration, schedule, team,","and contact pages explain","what is still pending."],"body","yellow")
box(s,1.2,10.1,24.6,2.9,["2027 dates, lineup, rules, fees, venue, and coordinator contacts","are awaiting confirmation."],"body","pink")

s=slide("04 Registration","pink")
box(s,1.2,1.4,25,2,["Registration is not open yet"],"big","pink")
box(s,1.2,4.1,14.8,7.4,["The old payment and upload form is hidden.","New POST submissions return HTTP 503.","Existing admin registration reads remain available."],"body","white")
box(s,17,4.1,8.7,7.4,["OPEN AFTER:","• 2027 programme","• dates and rules","• fees and payment","• contact details"],"body","yellow")
box(s,1.2,13.2,24,.8,["Status: implemented safeguard; reopening is planned after confirmation."],"small","pink")

s=slide("05 Next steps","green")
box(s,1.2,1.4,24,2,["Next steps for the 2027 launch"],"big","green")
box(s,1.2,4.0,24.6,6.9,["1  Confirm the official event information and organizers.","2  Publish dates, rules, prices, venue, and contacts.","3  Rebuild and verify the 2027 registration and payment flow.","4  Review desktop and mobile pages before deployment."],"body","white")
box(s,1.2,12.2,24.6,1.5,["Stack: Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL"],"tag","yellow")

fodp=OUT/"project-presentation.fodp"
fodp.write_bytes(ET.tostring(root,xml_declaration=True,encoding="UTF-8",pretty_print=True))
soffice=Path(r"C:\Program Files\LibreOffice\program\soffice.exe")
result=run([str(soffice),"-env:UserInstallation=file:///C:/MyCodes/interaction/interaction_2026/.tmp-lo-profile","--headless","--convert-to","pptx","--outdir",str(OUT),str(fodp)],capture_output=True,text=True,timeout=120)
print(result.stdout.strip(),result.stderr.strip())
if result.returncode: raise RuntimeError("Presentation conversion failed")
fodp.unlink()
print(doc_path)
print(OUT/"project-presentation.pptx")
