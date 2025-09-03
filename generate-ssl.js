const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const sslDir = path.join(__dirname, 'ssl');

// Create ssl directory if it doesn't exist
if (!fs.existsSync(sslDir)) {
  fs.mkdirSync(sslDir);
}

// Check if certificates already exist
if (fs.existsSync(path.join(sslDir, 'cert.pem')) && fs.existsSync(path.join(sslDir, 'key.pem'))) {
  console.log('SSL certificates already exist.');
  process.exit(0);
}

try {
  console.log('Generating self-signed SSL certificates...');
  
  // Generate private key
  execSync(`openssl genrsa -out "${path.join(sslDir, 'key.pem')}" 2048`, { stdio: 'inherit' });
  
  // Generate certificate
  execSync(`openssl req -new -x509 -key "${path.join(sslDir, 'key.pem')}" -out "${path.join(sslDir, 'cert.pem')}" -days 365 -subj "/C=US/ST=Dev/L=Dev/O=Dev/OU=Dev/CN=localhost"`, { stdio: 'inherit' });
  
  console.log('\n✅ SSL certificates generated successfully!');
  console.log('📁 Certificates saved to ssl/ directory');
  console.log('🔒 key.pem and cert.pem are ready for HTTPS');
  console.log('\n⚠️  Note: Browsers will show warnings for self-signed certificates in development.');
  
} catch (error) {
  console.error('\n❌ Error generating SSL certificates:');
  console.error('OpenSSL is required but not found in PATH.');
  console.log('\n📝 Solutions:');
  console.log('1. Install OpenSSL: https://slproweb.com/products/Win32OpenSSL.html');
  console.log('2. Or use mkcert: npm install -g mkcert && mkcert localhost');
  console.log('3. Or run without HTTPS (Facebook login may not work)');
  process.exit(1);
}
