import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LateOrderCompensationQuerySchema } from '../components'

const t = initTRPC.create()

export const lateOrderCompensationQueryRouter = t.router({
  postLateOrderCompensationQuery: t.procedure
    .input(Schema.toStandardSchemaV1(LateOrderCompensationQuerySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
