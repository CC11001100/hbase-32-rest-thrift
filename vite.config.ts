import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/hbase-32-rest-thrift/',
  server: {
    port: 54332,
  },
})
