import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const openapiJsonRouter = t.router({
  getOpenapiJson: t.procedure
    .output(v.pipe(v.object({}), v.description('OpenAPI 3.0 document.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
