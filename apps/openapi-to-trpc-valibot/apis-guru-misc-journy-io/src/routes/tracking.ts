import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const trackingRouter = t.router({
  getTrackingSnippet: t.procedure
    .input(v.object({ domain: v.string() }))
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.pipe(
            v.object({ domain: v.string(), snippet: v.string() }),
            v.description('A snippet'),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
