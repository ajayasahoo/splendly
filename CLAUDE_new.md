# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Tasks

### Running the Application
The application is a Flask app. To run it locally:

```bash
# Assuming venv is active
python app.py
```
The app runs on `http://localhost:5001`.

### Testing
This project uses `pytest` and `pytest-flask`. To run the test suite:

```bash
# Run all tests
pytest
```

## Architecture

- **`app.py`**: Main Flask application entry point, defining routes and configurations.
- **`database/`**: Contains database interaction logic.
- **`templates/`**: Jinja2 HTML templates.
- **`static/`**: Static assets (CSS, JS).
