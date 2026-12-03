import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PrepareQueryRequestSchema, PrepareQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101PrepareQueryRouter = t.router({
  postXAmzTargetTimestream20181101PrepareQuery: t.procedure
    .input(Schema.toStandardSchemaV1(PrepareQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(PrepareQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
