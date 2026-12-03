import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const _20140605Router = t.router({
  post20140605EventsXAmzClientContext: t.procedure
    .input(
      z.object({
        events: z.array(EventSchema).meta({ description: 'An array of Event JSON objects' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
