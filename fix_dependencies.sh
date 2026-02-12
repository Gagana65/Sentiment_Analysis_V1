#!/bin/bash

echo "🔧 Fixing Python Dependencies"
echo "=============================="

cd backend

# Activate virtual environment
source venv/bin/activate

# Uninstall problematic packages
echo "📦 Removing problematic packages..."
pip uninstall -y passlib bcrypt

# Install correct versions
echo "📥 Installing correct versions..."
pip install bcrypt==4.0.1
pip install passlib==1.7.4

# Verify installation
echo "✅ Verifying installation..."
python -c "
import bcrypt
print(f'✅ bcrypt version: {bcrypt.__version__}')

try:
    # Test password hashing
    password = b'test123'
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password, salt)
    verified = bcrypt.checkpw(password, hashed)
    print(f'✅ bcrypt test: {verified}')
except Exception as e:
    print(f'❌ bcrypt error: {e}')
"

echo "🎉 Dependencies fixed!"