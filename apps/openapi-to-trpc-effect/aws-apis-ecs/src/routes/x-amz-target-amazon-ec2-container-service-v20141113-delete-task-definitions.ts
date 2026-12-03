import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteTaskDefinitionsRequestSchema,
  DeleteTaskDefinitionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitionsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTaskDefinitionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTaskDefinitionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
