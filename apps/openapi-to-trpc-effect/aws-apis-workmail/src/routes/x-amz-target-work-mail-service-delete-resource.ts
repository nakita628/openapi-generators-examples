import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourceRequestSchema, DeleteResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteResourceRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteResource: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
