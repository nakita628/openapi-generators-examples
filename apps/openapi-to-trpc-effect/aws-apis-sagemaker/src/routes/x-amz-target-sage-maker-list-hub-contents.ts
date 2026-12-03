import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListHubContentsRequestSchema, ListHubContentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHubContentsRouter = t.router({
  postXAmzTargetSageMakerListHubContents: t.procedure
    .input(Schema.toStandardSchemaV1(ListHubContentsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListHubContentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
