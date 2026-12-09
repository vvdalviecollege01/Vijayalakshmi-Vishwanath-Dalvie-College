# V. V. Dalvie Model College Website

Responsive bilingual (English/Marathi) static website for Vijayalakshmi Vishwanath Dalvie College, Talere, Sindhudurg. Built with HTML, CSS and JavaScript for GitHub Pages.

## Preview locally
1. Extract the ZIP file.
2. Open the `vvd_college_website` folder.
3. Double-click `index.html` in a browser. For development, open the folder in VS Code and use Live Server.

## Website pages
- `index.html` – Home, college overview, programmes, admissions, notices, student information and photo gallery.
- `about-college.html` – Background and establishment date.
- `principal-message.html` – Draft message attributed to the Principal; approval is required before official publication.
- `vision-mission.html` – Proposed institutional vision and mission; approval is required before official publication.
- `facilities.html` – Facilities overview; verify current availability before publication.
- `departments.html` and `dept-*.html` – Programme directory and dedicated pages for B.Sc. IT, BMS, BAF, BBI, BAMMC and B.Com.
- `faculty-staff.html` – Faculty and staff information template.
- `notices-downloads.html` – Supplied syllabi, timetables, academic calendar and workload file.
- `contact.html` – Contact details and Google Maps search link.

## College information supplied for this website
- Institution: Vijayalakshmi Vishwanath Dalvie College (V. V. Dalvie College).
- Started: 14 July 2014.
- Address: NH 66, A/P Talere, Tal. Kankavli, Dist. Sindhudurg – 416801, Maharashtra, India.
- Phone: +91 9421235570.
- Email: ssveling@rediffmail.com.
- University: University of Mumbai.

## Before public launch
1. Obtain approval for the Principal's Message and Vision & Mission wording.
2. Verify that each facility listed is currently available.
3. Verify programme approvals, faculty, intake, current syllabi and admission links.
4. Verify the phone number, email address, postal address and external links.
5. Add only approved notices and current admission information.
6. Review every page on desktop and mobile in both English and Marathi.

## Publish using GitHub Pages
1. Create a GitHub repository.
2. Upload the **contents** of the `vvd_college_website` folder to the repository root (not the outer ZIP folder).
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then Save.
5. Wait for the published URL shown in Settings → Pages.

## Technical scope
This is a static website. It does not include a database, administrator login, online admission form, student login or result processing. Such features require a secure backend or an approved external platform.


Faculty profile update (30 Nov 2026): Mugdha Atul Kamat, Mr. Ninad Janardan Dani, and Naresh Nivrutti Shetye are presented in matching responsive blue-and-white profile cards using their existing original photographs. Ninad's title is Head of Department (H.O.D.) only, Information Technology. No unprovided qualification details have been added.


## Photo gallery update (3 December 2026)
- Added 10 supplied college event photographs to the home page photo gallery.
- Images are stored in `assets/gallery/college-event-01.jpg` through `college-event-10.jpg`.
- Existing campus photographs and website pages were retained.


## Homepage slideshow update (3 December 2026)
- The homepage hero now displays five supplied college photographs in an automatic slideshow.
- Slides change every 4.5 seconds and include previous/next arrows and clickable position dots.
- The slideshow pauses while the pointer is over it and respects reduced-motion preferences.


## Homepage media update (3 December 2026)
- Kept the original college building photograph as the first slideshow slide.
- Added all 20 photographs from the newly supplied `collegephoto3.zip` as further automatically sliding homepage photos.
- Added a College Video section with an HTML5 video player on the homepage.
- Place the supplied `VID20240202132856.mp4` at `assets/videos/college-event-video.mp4` after hosting/optimizing it. The original video is about 403 MB; GitHub rejects individual files above 100 MB, so host it on YouTube or another video host, or compress it below 100 MB before committing.
