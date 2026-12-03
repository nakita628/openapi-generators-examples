import { initTRPC } from '@trpc/server'
import { edgeConfigRouter } from './edge-config'
import { registrationRouter } from './registration'
import { v1Router } from './v1'
import { v10Router } from './v10'
import { v11Router } from './v11'
import { v12Router } from './v12'
import { v13Router } from './v13'
import { v2Router } from './v2'
import { v3Router } from './v3'
import { v4Router } from './v4'
import { v5Router } from './v5'
import { v6Router } from './v6'
import { v7Router } from './v7'
import { v8Router } from './v8'
import { v9Router } from './v9'

const t = initTRPC.create()

export const appRouter = t.router({
  edgeConfig: edgeConfigRouter,
  registration: registrationRouter,
  v1: v1Router,
  v10: v10Router,
  v11: v11Router,
  v12: v12Router,
  v13: v13Router,
  v2: v2Router,
  v3: v3Router,
  v4: v4Router,
  v5: v5Router,
  v6: v6Router,
  v7: v7Router,
  v8: v8Router,
  v9: v9Router,
})
