import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSizeConstraintSetsRequestSchema,
  ListSizeConstraintSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListSizeConstraintSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListSizeConstraintSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListSizeConstraintSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSizeConstraintSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
