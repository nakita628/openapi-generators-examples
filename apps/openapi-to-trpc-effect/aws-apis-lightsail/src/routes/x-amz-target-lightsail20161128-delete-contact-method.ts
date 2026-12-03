import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContactMethodRequestSchema, DeleteContactMethodResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteContactMethodRouter = t.router({
  postXAmzTargetLightsail20161128DeleteContactMethod: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContactMethodRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteContactMethodResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
