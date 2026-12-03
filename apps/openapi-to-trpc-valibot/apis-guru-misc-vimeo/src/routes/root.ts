import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EndpointSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      v.partial(v.object({ openapi: v.pipe(v.boolean(), v.metadata({ examples: ['true'] })) })),
    )
    .output(EndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
