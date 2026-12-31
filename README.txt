SQOT FUTURE ENGINE 2.0
======================

WHAT'S INCLUDED
- Flask website with a responsive futuristic interface.
- Working year, country and optional city/region selector.
- Six scenario lenses: cities, transport, energy, education, AI/technology and climate resilience.
- Scenario assumptions, uncertainty labels, copy-summary and print-to-PDF controls.
- Links to established research institutions.

IMPORTANT ACCURACY NOTE
SQOT 2.0 is a rule-based illustrative scenario builder. It does NOT fetch live statistics,
verify current national plans, or connect to an AI model/API. The generated text is a structured
possibility, not a researched country forecast or a guaranteed prediction. The research links
are starting points; open the original reports and current official datasets before making factual claims.

RUN ON WINDOWS
1. Extract the SQOT_2.0 ZIP file.
2. Open the extracted SQOT_2.0 folder.
3. Double-click run_sqot.bat.
4. Keep the black window open.
5. Open http://127.0.0.1:5000 in Microsoft Edge or Chrome.
6. To stop SQOT, close the black window or press CTRL+C in it.

REQUIREMENTS
- Python installed and available as the 'python' command.
- Internet connection is only needed for the optional Google Fonts; the app itself runs locally.
- Flask is installed automatically by run_sqot.bat using requirements.txt.

PROJECT STRUCTURE
SQOT_2.0/
  app.py
  requirements.txt
  run_sqot.bat
  templates/index.html
  static/css/style.css
  static/js/app.js
