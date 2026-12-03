import { initTRPC } from '@trpc/server'
import { hackathonsRouter } from './hackathons'
import { swaggerDocJsonRouter } from './swagger-doc-json'
import { swaggerDocRouter } from './swagger-doc'

const t = initTRPC.create()

export const appRouter = t.router({
  hackathons: hackathonsRouter,
  swaggerDocJson: swaggerDocJsonRouter,
  swaggerDoc: swaggerDocRouter,
})
