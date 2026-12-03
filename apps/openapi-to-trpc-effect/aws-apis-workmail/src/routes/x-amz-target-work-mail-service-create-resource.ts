import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateResourceRequestSchema, CreateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateResourceRouter = t.router({
  postXAmzTargetWorkMailServiceCreateResource: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
