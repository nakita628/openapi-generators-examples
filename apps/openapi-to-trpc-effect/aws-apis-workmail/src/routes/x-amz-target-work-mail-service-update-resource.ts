import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateResourceRequestSchema, UpdateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateResourceRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateResource: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
