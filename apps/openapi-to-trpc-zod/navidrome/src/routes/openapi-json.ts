import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const openapiJsonRouter = t.router({
  getOpenapiJson: t.procedure
    .output(z.object({}).meta({ description: 'OpenAPI 3.0 document.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
