import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAPIKeysRequestSchema, ListAPIKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListAPIKeysRouter = t.router({
  postXAmzTargetAWSWAF20190729ListAPIKeys: t.procedure
    .input(Schema.toStandardSchemaV1(ListAPIKeysRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAPIKeysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
