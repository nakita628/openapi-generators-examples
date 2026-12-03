import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDiskRequestSchema, DeleteDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDiskRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDisk: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDiskRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDiskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
