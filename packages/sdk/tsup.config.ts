import { defineConfig } from 'tsup';

export default defineConfig({
  // `src/auth/index.ts` is a second entry rather than part of the barrel on
  // purpose. Importing it must not pull in `src/main.ts`, which the moment it
  // loads configures the shared client with a cross-origin base URL, the
  // server-only API key and a 60s revalidate — all three of which break a
  // browser-side login. Only a separate entry keeps that out of the auth
  // bundle; re-exporting auth from `src/index.ts` would undo it.
  entry: ['src/index.ts', 'src/auth/index.ts'],
  format: ['cjs', 'esm'],
  clean: true,
  // Both entries wrap the same generated client. Without splitting each one
  // inlines its own copy, which is what would ship the whole admin surface to
  // a browser that only asked for the six auth calls.
  splitting: true,
  dts: {
    resolve: true,
    entry: [
      "./src/index.ts",
      "./src/auth/index.ts"
    ],
    compilerOptions: {
      moduleResolution: "node"
    }
  },
});
