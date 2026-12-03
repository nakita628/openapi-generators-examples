import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContainerImageRequestSchema, DeleteContainerImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteContainerImageRouter = t.router({
  postXAmzTargetLightsail20161128DeleteContainerImage: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContainerImageRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteContainerImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
