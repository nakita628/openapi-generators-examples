import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const timeRouter = t.router({
  getTime: t.procedure
    .input(v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })))
    .output(v.array(v.pipe(v.number(), v.integer())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
