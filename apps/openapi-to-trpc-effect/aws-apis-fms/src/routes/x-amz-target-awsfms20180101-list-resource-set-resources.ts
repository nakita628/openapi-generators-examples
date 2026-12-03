import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListResourceSetResourcesRequestSchema,
  ListResourceSetResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListResourceSetResourcesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListResourceSetResources: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourceSetResourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListResourceSetResourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
