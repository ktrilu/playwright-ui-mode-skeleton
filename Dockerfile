FROM mcr.microsoft.com/playwright:v1.55.0-noble

WORKDIR /work
COPY package.json ./
RUN npm install
RUN npm ci && npx playwright install --with-deps
COPY . .

# Exponer el puerto de la UI de Playwright
EXPOSE 9323

# Expose Playwright UI Mode on 0.0.0.0:9323
CMD ["bash","-lc","DISPLAY=:99 npm test -- --ui --ui-host 0.0.0.0 --ui-port 9323"]
