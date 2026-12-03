import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListHubsRequestSchema, ListHubsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHubsRouter = t.router({
  postXAmzTargetSageMakerListHubs: t.procedure
    .input(Schema.toStandardSchemaV1(ListHubsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListHubsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
