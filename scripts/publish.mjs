import { cpSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

rmSync(resolve('assets'), { recursive: true, force: true })
cpSync(resolve('dist/app.html'), resolve('index.html'))
cpSync(resolve('dist/assets'), resolve('assets'), { recursive: true })
console.log('Published build to repo root for GitHub Pages.')
