import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EndpointSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      z.object({
        openapi: z
          .boolean()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    )
    .output(EndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
