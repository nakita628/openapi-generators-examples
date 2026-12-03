import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetachDiskRequestSchema, DetachDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachDiskRouter = t.router({
  postXAmzTargetLightsail20161128DetachDisk: t.procedure
    .input(Schema.toStandardSchemaV1(DetachDiskRequestSchema))
    .output(Schema.toStandardSchemaV1(DetachDiskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
