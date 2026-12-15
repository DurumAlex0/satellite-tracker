# The recipe Docker follows to build the server's container

# Start from a small Linux with Python 3.11 already installed
FROM python:3.11-slim

# Work inside the /app folder of the container
WORKDIR /app

# Install the Python libraries the server needs
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the server's code into the container
COPY backend ./backend

# Start the server (port 8000 on your Mac, or the port Render gives it online)
CMD uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-8000}
