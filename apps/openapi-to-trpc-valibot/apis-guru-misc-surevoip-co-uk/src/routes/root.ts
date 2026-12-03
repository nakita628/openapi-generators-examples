import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      v.object({
        hypermedia: v.optional(v.picklist(['yes', 'no']), 'yes'),
        'content-type': v.optional(
          v.picklist(['application/json', 'text/html', 'text/xml', 'application/xml']),
          'application/json',
        ),
      }),
    )
    .output(v.partial(v.object({ status: v.literal('OK') })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
