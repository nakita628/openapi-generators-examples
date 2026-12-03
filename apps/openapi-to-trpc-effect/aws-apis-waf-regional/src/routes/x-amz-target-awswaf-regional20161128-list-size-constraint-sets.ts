import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSizeConstraintSetsRequestSchema,
  ListSizeConstraintSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListSizeConstraintSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListSizeConstraintSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSizeConstraintSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
