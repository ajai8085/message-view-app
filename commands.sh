 pnpm install tailwindcss @tailwindcss/vite
pnpm install react-router-dom
pnpm add -D eslint-config-prettier
pnpm add --save-dev --save-exact prettier
pnpm install prettier-plugin-tailwindcss

pnpm add --save-dev husky lint-staged
pnpm exec husky init
node --eval "fs.writeFileSync('.husky/pre-commit','pnpm exec lint-staged\n')"


