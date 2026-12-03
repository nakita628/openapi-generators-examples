import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const _20140605Router = t.router({
  post20140605EventsXAmzClientContext: t.procedure
    .input(
      v.object({
        events: v.pipe(v.array(EventSchema), v.description('An array of Event JSON objects')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
