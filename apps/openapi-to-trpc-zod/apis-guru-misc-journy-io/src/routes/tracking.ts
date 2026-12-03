import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const trackingRouter = t.router({
  getTrackingSnippet: t.procedure
    .input(z.object({ domain: z.string() }))
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z
            .object({ domain: z.string(), snippet: z.string() })
            .meta({ description: 'A snippet' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
