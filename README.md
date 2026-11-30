# EcoCircuit – Smart E-Waste Management and Recycling System
BCS508 – Environmental Studies and E-Waste Management

A browser-based prototype that helps users classify, manage and responsibly dispose of electronic waste.
Built with HTML5, CSS3, JavaScript, Chart.js and Local Storage. **Rule-based logic only: no AI/ML is used.**
Recycling centres are **demonstration data**, and collection requests are **simulated**.

## Features
Dashboard · E-waste classification · Rule-based disposal advice · Centre locator (search + optional geolocation) · Collection request form · Impact calculator · Green points and badges · Analytics (Chart.js) · Awareness section · Disposal history (mark collected / delete)

## Run locally
1. Install VS Code and the *Live Server* extension.
2. Open the `EcoCircuit` folder (File → Open Folder).
3. Right-click `index.html` → *Open with Live Server* (or just double-click the file). Internet is needed only to load Chart.js.

## Deploy with GitHub Pages
1. Create a GitHub repository named `ecocircuit`.
2. In the project folder run: `git init`, `git add .`, `git commit -m "EcoCircuit"`, `git branch -M main`, `git remote add origin https://github.com/<your-username>/ecocircuit.git`, `git push -u origin main`.
3. On GitHub: Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. After about a minute the site is live at `https://<your-username>.github.io/ecocircuit/`. Use that link in the form.

## Assumptions
Default item weights are typical averages; 80% of mass is assumed recovered and 2 kg CO₂e avoided per kg recycled (illustrative only). Points: 10 per item + 5 per kg once collected.

## Workflow
```mermaid
flowchart TD
A[User opens app] --> B[Select device and condition]
B --> C[Classify category and hazard]
C --> D{Rule-based decision}
D -->|Repair/Reuse/Donate| E[Show advice]
D -->|Recycle| F[Find centre / submit request]
F --> G[Record saved in Local Storage]
G --> H[Mark collected: green points awarded]
H --> I[Dashboard and charts update]
```

## Architecture
```mermaid
flowchart LR
U[User] --> UI[HTML/CSS interface]
UI --> JS[script.js rule engine]
JS <--> LS[(Local Storage)]
JS --> CH[Chart.js analytics]
JS --> DD[Demo centre data]
```

---
# Google Form answers

**Environmental Problem Selected:** Improper disposal of electronic waste (e-waste).

**Proposed Digital Solution (≈170 words):**
EcoCircuit is a web-based e-waste management prototype that helps individuals dispose of electronic devices responsibly. Users select a device such as a phone, laptop, battery, charger or television, and the system classifies it by waste category and explains its environmental hazards. A rule-based engine then recommends whether the item should be repaired, reused, donated or recycled based on its type, condition and age. Users can search demonstration recycling centres, submit simulated collection requests, and view the estimated weight of waste diverted from landfills using clearly stated assumptions. A virtual green-points system rewards responsible disposal, while the analytics dashboard shows category-wise waste, recycling progress and monthly records. An awareness section explains the dangers of toxic substances such as lead, cadmium and mercury and lists safe recycling practices. Records are stored in the browser using Local Storage, so no server or paid service is needed. By encouraging reuse, proper recycling and informed behaviour, EcoCircuit reduces landfill dumping, toxic leaching and resource loss.

**Technology Used:** Web Application, Data Analytics, Other (Local Storage and rule-based logic).
*(Not selected: AI, ML, IoT, GIS, Cloud, Blockchain, Computer Vision, Sensors, as none are implemented. Browser geolocation only sorts demo centres by distance.)*

**Input Data Required:**
| Input | Purpose | Possible source |
|---|---|---|
| Device type | Classification and hazard lookup | User selection |
| Condition and age | Repair/reuse/donate/recycle rules | User entry |
| Quantity and weight | Impact estimate | User entry / default averages |
| Location (text or browser geolocation) | Centre search, collection request | User / browser |
| Preferred collection date | Scheduling the simulated request | User entry |
| Centre list | Locator | Demo data; in practice CPCB/SPCB authorised recycler lists |

**How Does the System Work?**
- **Input:** The user chooses a device, condition, age, quantity, location and date through forms.
- **Processing:** JavaScript looks up the device's category and hazards, applies if-else rules to produce a repair/reuse/donate/recycle recommendation, calculates weight, landfill diversion and CO₂e using stated assumptions, filters centres by search or distance, and saves each request to Local Storage.
- **Output:** The user sees the classification, the recommendation, nearby centres, impact figures, green points and badges, updated dashboard cards, Chart.js analytics and an editable disposal history.

**Expected Environmental Benefits:**
- Less e-waste sent to landfills and open burning.
- Reduced soil and groundwater contamination from lead, cadmium and mercury.
- Longer device life through repair, reuse and donation.
- Recovery of valuable materials, reducing the need for virgin mining.
- Greater public awareness and safer disposal habits.

**Developed System / Prototype Link:** Push the project to GitHub and enable Pages (see steps above). Paste the resulting `https://<your-username>.github.io/ecocircuit/` link.

---
# Documentation
**Problem statement:** Large volumes of discarded electronics are dumped, burned or handled informally because people lack guidance on classification, disposal options and authorised centres.

**Objectives:** Help users identify and classify e-waste; recommend repair/reuse/donation/recycling; locate collection centres; estimate landfill diversion; encourage responsible behaviour; spread awareness.

**Functional requirements:** FR1 select and classify device; FR2 give disposal recommendation; FR3 search centres; FR4 submit and track requests; FR5 calculate impact; FR6 award points; FR7 show analytics; FR8 manage history.

**Advantages:** Free, no backend, beginner-friendly, works offline apart from Chart.js, transparent rules.
**Limitations:** Data stays in one browser; demo centres; simulated collection; estimates are approximate; no user accounts.
**Future enhancements:** Real authorised-centre database, map integration, backend with login, barcode/photo input, collection partner integration.
**Conclusion:** EcoCircuit shows how a simple web tool can guide responsible e-waste handling and raise awareness.

# Viva questions
1. **Is it AI?** No. It uses rule-based if-else logic.
2. **Why Local Storage?** It needs no server; the limitation is data stays in one browser.
3. **Are the centres real?** No, they are labelled demo data; real ones come from CPCB/SPCB lists.
4. **How is impact computed?** Weight × assumed 80% recovery; CO₂e uses an assumed 2 kg/kg factor.
5. **What is e-waste?** Discarded electrical and electronic equipment; in India it is governed by the E-Waste (Management) Rules, 2022.
6. **How could it scale?** Add a backend database, real centre APIs and authentication.
