import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachDiskRequestSchema, AttachDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachDiskRouter = t.router({
  postXAmzTargetLightsail20161128AttachDisk: t.procedure
    .input(Schema.toStandardSchemaV1(AttachDiskRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachDiskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
