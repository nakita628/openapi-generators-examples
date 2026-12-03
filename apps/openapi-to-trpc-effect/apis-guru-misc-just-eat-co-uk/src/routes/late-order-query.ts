import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LateOrderQuerySchema } from '../components'

const t = initTRPC.create()

export const lateOrderQueryRouter = t.router({
  postLateOrderQuery: t.procedure
    .input(Schema.toStandardSchemaV1(LateOrderQuerySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
