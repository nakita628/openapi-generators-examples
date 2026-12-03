import { initTRPC, TRPCError } from '@trpc/server'
import { ListServiceVersionsRequestSchema, ListServiceVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersions: t.procedure
    .input(ListServiceVersionsRequestSchema)
    .output(ListServiceVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
