import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterTaskDefinitionRequestSchema,
  RegisterTaskDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinitionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterTaskDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterTaskDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
