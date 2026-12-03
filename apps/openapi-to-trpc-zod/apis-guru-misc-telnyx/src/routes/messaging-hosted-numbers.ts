import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HostedNumberSchema } from '../components'

const t = initTRPC.create()

export const messagingHostedNumbersRouter = t.router({
  deleteMessagingHostedNumbersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: HostedNumberSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
