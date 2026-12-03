import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDiskRequestSchema, GetDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDiskRouter = t.router({
  postXAmzTargetLightsail20161128GetDisk: t.procedure
    .input(Schema.toStandardSchemaV1(GetDiskRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDiskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
