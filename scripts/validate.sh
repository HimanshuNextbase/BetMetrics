#!/bin/bash

echo "=== BetMetrics Validation Script ==="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

ERRORS=0

# 1. Check for banned packages
echo "1. Checking for banned packages..."
BANNED_PKGS=("@react-native-async-storage/async-storage" "react-native-mmkv" "react-native-toast-message" "expo-dev-client")
for pkg in "${BANNED_PKGS[@]}"; do
  if grep -q "\"$pkg\"" package.json 2>/dev/null; then
    echo -e "${RED}❌ BANNED: $pkg found in package.json${NC}"
    ERRORS=$((ERRORS + 1))
  fi
done
if [ $ERRORS -eq 0 ]; then
  echo -e "${GREEN}✅ No banned packages found${NC}"
fi
echo ""

# 2. Check for dangerous Zustand patterns
echo "2. Checking for dangerous Zustand patterns..."
if grep -rn "useStore.*=>", app/ src/ --include="*.tsx" 2>/dev/null | grep -q "s\.", ; then
  echo -e "${YELLOW}⚠️  Found potential function calls in selectors${NC}"
else
  echo -e "${GREEN}✅ No dangerous selectors found${NC}"
fi
echo ""

# 3. Check for conditional Stack.Screen
echo "3. Checking for conditional Stack.Screen..."
if grep -rn "{.*&&.*<Stack.Screen" app/ --include="*.tsx" 2>/dev/null || \
   grep -rn "{.*" app/ --include="*.tsx" 2>/dev/null | grep -q "Stack.Screen"; then
  echo -e "${YELLOW}⚠️  Potential conditional Stack.Screen found${NC}"
else
  echo -e "${GREEN}✅ No conditional screens found${NC}"
fi
echo ""

# 4. Check app.json required fields
echo "4. Checking app.json required fields..."
if ! grep -q '"name"' app.json; then
  echo -e "${RED}❌ Missing 'name' in app.json${NC}"
  ERRORS=$((ERRORS + 1))
fi
if ! grep -q '"slug"' app.json; then
  echo -e "${RED}❌ Missing 'slug' in app.json${NC}"
  ERRORS=$((ERRORS + 1))
fi
if ! grep -q '"scheme"' app.json; then
  echo -e "${RED}❌ Missing 'scheme' in app.json${NC}"
  ERRORS=$((ERRORS + 1))
fi
if [ $ERRORS -eq 0 ]; then
  echo -e "${GREEN}✅ app.json has all required fields${NC}"
fi
echo ""

# 5. Test web export
echo "5. Testing web export..."
npx expo export --platform web 2>&1 | head -50
if [ ${PIPESTATUS[0]} -eq 0 ]; then
  echo -e "${GREEN}✅ Web export successful${NC}"
else
  echo -e "${RED}❌ Web export failed${NC}"
  ERRORS=$((ERRORS + 1))
fi
echo ""

# Summary
echo "=== Validation Summary ==="
if [ $ERRORS -eq 0 ]; then
  echo -e "${GREEN}VALIDATION PASSED — safe to build${NC}"
  exit 0
else
  echo -e "${RED}VALIDATION FAILED — $ERRORS errors found${NC}"
  exit 1
fi
