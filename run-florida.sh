#!/bin/bash

# Load Florida Realtors environment variables
export $(cat .env.florida | grep -v '^#' | xargs)

# Run the AI-enhanced form filler
node ai-form-filler.js
