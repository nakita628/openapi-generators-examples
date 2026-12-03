import { initTRPC } from '@trpc/server'
import { convertRouter } from './convert'
import { fetchRouter } from './fetch'
import { parseRouter } from './parse'
import { serpRouter } from './serp'

const t = initTRPC.create()

export const appRouter = t.router({
  convert: convertRouter,
  fetch: fetchRouter,
  parse: parseRouter,
  serp: serpRouter,
})
