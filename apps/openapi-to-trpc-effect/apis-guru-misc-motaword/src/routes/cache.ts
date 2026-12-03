import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  deleteCacheKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
