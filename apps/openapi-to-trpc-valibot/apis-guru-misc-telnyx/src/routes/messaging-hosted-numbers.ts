import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HostedNumberSchema } from '../components'

const t = initTRPC.create()

export const messagingHostedNumbersRouter = t.router({
  deleteMessagingHostedNumbersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: HostedNumberSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
