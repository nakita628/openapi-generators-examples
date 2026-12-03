import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListGeoMatchSetsRequestSchema, ListGeoMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListGeoMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListGeoMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListGeoMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListGeoMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
