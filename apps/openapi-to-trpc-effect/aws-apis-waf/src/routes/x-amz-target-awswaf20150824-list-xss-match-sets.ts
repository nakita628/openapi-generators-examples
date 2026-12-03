import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListXssMatchSetsRequestSchema, ListXssMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListXssMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListXssMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListXssMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListXssMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
