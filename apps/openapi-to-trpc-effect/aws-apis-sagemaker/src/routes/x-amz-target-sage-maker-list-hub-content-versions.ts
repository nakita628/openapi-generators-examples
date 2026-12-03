import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListHubContentVersionsRequestSchema,
  ListHubContentVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHubContentVersionsRouter = t.router({
  postXAmzTargetSageMakerListHubContentVersions: t.procedure
    .input(Schema.toStandardSchemaV1(ListHubContentVersionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListHubContentVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
