import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      z.object({
        hypermedia: z.enum(['yes', 'no']).default('yes').exactOptional(),
        'content-type': z
          .enum(['application/json', 'text/html', 'text/xml', 'application/xml'])
          .default('application/json')
          .exactOptional(),
      }),
    )
    .output(z.object({ status: z.literal('OK').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
