import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MergeBranchesByThreeWayInputSchema,
  MergeBranchesByThreeWayOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergeBranchesByThreeWayRouter = t.router({
  postXAmzTargetCodeCommit20150413MergeBranchesByThreeWay: t.procedure
    .input(Schema.toStandardSchemaV1(MergeBranchesByThreeWayInputSchema))
    .output(Schema.toStandardSchemaV1(MergeBranchesByThreeWayOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
