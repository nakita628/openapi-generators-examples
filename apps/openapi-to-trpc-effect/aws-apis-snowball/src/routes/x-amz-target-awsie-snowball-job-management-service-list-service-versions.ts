import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListServiceVersionsRequestSchema, ListServiceVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersions: t.procedure
    .input(Schema.toStandardSchemaV1(ListServiceVersionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListServiceVersionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
