#!/bin/bash
export PATH="/opt/homebrew/opt/node/bin:/opt/homebrew/bin:$PATH"
cd /Users/sebastiaan/git/996-trainer
exec /opt/homebrew/opt/node/bin/npx next dev --port 3004
