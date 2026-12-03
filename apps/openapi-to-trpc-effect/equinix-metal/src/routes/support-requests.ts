import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SupportRequestInputSchema } from '../components'

const t = initTRPC.create()

export const supportRequestsRouter = t.router({
  postSupportRequests: t.procedure
    .input(Schema.toStandardSchemaV1(SupportRequestInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
