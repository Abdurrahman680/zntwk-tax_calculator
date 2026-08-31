FROM nginx:alpine

# Copy the frontend application files to Nginx's default public directory
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/
COPY taxCalculator.js /usr/share/nginx/html/
COPY favicon.ico /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Nginx starts automatically
