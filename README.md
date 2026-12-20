# A Little Christmas Friend

A Vietnamese, landscape-first Christmas greeting card. Built with static HTML, CSS and JavaScript. No dependencies, network calls, accounts, or data tracking. The illustrations are original AI-generated artwork based on a toy reference; the piano miniature is an original synthesized melody.

## Preview
Open `index.html` or run `python -m http.server 8000` in this folder and visit http://localhost:8000.
Rotate a mobile device to landscape. Tap **Mở món quà** to begin and enable sound. The letter stays on screen until the reader chooses to proceed. Sound and auto-advancement pause while the phone is upright or the tab is hidden.

## Publish on GitHub Pages
1. Create a public GitHub repository named `christmas-little-friend`.
2. Upload **all files inside this folder**, preserving the folder structure. The first branch should be `main`.
3. In **Settings > Pages**, choose **GitHub Actions** as Build and deployment source.
4. In **Actions**, run **Deploy Christmas card** (or push to main).
5. Verify the Pages URL opens on a phone; it should follow the pattern `https://<username>.github.io/christmas-little-friend/`.
6. Generate a static QR code from the **verified live URL**, and test it by scanning with a phone. Never print an unverified or preview URL.

If using branch deployment instead, select main / root in Settings > Pages. The static files do not need any build step.
The site has a noindex directive to reduce search visibility, but it is still public and accessible to anyone with the URL. No access control is implemented.

## Print tag
The recommended tag is 45 × 70 mm, ivory 350 gsm, double-sided, matte, 3 mm rounded corners, 4 mm punched hole. QR black on white, about 28 mm including a quiet zone. Create the QR only after the live URL has been verified.
