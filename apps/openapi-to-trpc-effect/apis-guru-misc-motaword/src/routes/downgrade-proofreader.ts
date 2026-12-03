import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const downgradeProofreaderRouter = t.router({
  postDowngradeProofreader: t.procedure
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
