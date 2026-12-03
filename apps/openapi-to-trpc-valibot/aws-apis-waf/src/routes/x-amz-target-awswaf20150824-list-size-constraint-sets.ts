import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSizeConstraintSetsRequestSchema,
  ListSizeConstraintSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListSizeConstraintSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListSizeConstraintSets: t.procedure
    .input(ListSizeConstraintSetsRequestSchema)
    .output(ListSizeConstraintSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
