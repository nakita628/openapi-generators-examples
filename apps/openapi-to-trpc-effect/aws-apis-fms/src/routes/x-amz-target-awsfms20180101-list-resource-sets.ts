import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListResourceSetsRequestSchema, ListResourceSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListResourceSetsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListResourceSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourceSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListResourceSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
