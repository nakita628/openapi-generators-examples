import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListIPSetsRequestSchema, ListIPSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListIPSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListIPSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListIPSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListIPSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
