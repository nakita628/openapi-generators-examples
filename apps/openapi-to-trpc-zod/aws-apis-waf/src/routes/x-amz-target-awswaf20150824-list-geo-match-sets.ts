import { initTRPC, TRPCError } from '@trpc/server'
import { ListGeoMatchSetsRequestSchema, ListGeoMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListGeoMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListGeoMatchSets: t.procedure
    .input(ListGeoMatchSetsRequestSchema)
    .output(ListGeoMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
