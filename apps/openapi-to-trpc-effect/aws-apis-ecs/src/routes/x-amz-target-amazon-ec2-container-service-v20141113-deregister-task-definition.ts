import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterTaskDefinitionRequestSchema,
  DeregisterTaskDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinitionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterTaskDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterTaskDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
