import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListGeoMatchSetsRequestSchema, ListGeoMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListGeoMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListGeoMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListGeoMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListGeoMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
