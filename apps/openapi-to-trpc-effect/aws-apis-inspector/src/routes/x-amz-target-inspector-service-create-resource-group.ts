import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateResourceGroupRequestSchema, CreateResourceGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateResourceGroupRouter = t.router({
  postXAmzTargetInspectorServiceCreateResourceGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResourceGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResourceGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
