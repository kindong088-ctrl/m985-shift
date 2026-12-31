FROM mcr.microsoft.com/playwright/python:v1.55.0-noble
RUN python -m pip install --no-cache-dir playwright==1.55.0 'cryptography>=46,<51' 'aiohttp>=3.12,<4'
COPY install.py /tmp/install.py
RUN python /tmp/install.py
ENV PYTHONPATH=/opt/gok PYTHONDONTWRITEBYTECODE=1
