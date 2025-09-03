const fs = require('fs');
const path = require('path');
const selfsigned = require('selfsigned');

const sslDir = path.join(__dirname, 'ssl');

// Create ssl directory if it doesn't exist
if (!fs.existsSync(sslDir)) {
  fs.mkdirSync(sslDir);
}

// Check if certificates already exist
if (fs.existsSync(path.join(sslDir, 'cert.pem')) && fs.existsSync(path.join(sslDir, 'key.pem'))) {
  console.log('✅ SSL certificates already exist.');
  process.exit(0);
}

try {
  console.log('🔐 Generating self-signed SSL certificates...');
  
  // Generate self-signed certificate
  const attrs = [{ name: 'commonName', value: 'localhost' }];
  const pems = selfsigned.generate(attrs, { 
    keySize: 2048,
    days: 365,
    algorithm: 'sha256',
    extensions: [{
      name: 'subjectAltName',
      altNames: [
        { type: 2, value: 'localhost' },
        { type: 2, value: '127.0.0.1' }
      ]
    }]
  });
  
  // Write certificate files
  fs.writeFileSync(path.join(sslDir, 'key.pem'), pems.private);
  fs.writeFileSync(path.join(sslDir, 'cert.pem'), pems.cert);
  
  console.log('✅ SSL certificates generated successfully!');
  console.log('📁 Certificates saved to ssl/ directory');
  console.log('🔒 key.pem and cert.pem are ready for HTTPS');
  console.log('\n⚠️  Note: Browsers will show warnings for self-signed certificates in development.');
  
} catch (error) {
  console.error('\n❌ Error generating SSL certificates:', error);
  process.exit(1);
}
