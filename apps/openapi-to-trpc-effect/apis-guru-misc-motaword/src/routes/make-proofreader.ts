import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const makeProofreaderRouter = t.router({
  postMakeProofreader: t.procedure
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
