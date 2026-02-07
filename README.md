
# SENTINEL: Local Intelligence Suite

A client-side public safety analysis tool designed to detect **Semantic Camouflage** and **Dog-Whistles** in socio-political content, specifically within the Indian context.

## 100% Client-Side / No API / No AI
This application functions entirely offline using a rule-based heuristic engine. It uses a weighted dictionary to identify:
- **Coded Slang**: (e.g., "Guests" used for agitators).
- **Historical Triggers**: Mentions of sensitive years (84, 92, 02).
- **Actionability Markers**: Real-time urgency and location targeting.

## How it works
1. **Linguistic Scan**: The input is tokenized and matched against a local dictionary of known coded terminology.
2. **Weighted Scoring**: Scores are assigned based on the severity and combination of found triggers.
3. **Causal Bridge Generation**: A rule-based report generator builds a reasoning pathway based on the identified components.

## Technology
- **React 19**: Frontend framework.
- **Tailwind CSS**: Dashboard styling.
- **Local Storage**: Persists audit archives within the browser.
