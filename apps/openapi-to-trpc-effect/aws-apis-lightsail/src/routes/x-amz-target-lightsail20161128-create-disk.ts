import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDiskRequestSchema, CreateDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDiskRouter = t.router({
  postXAmzTargetLightsail20161128CreateDisk: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDiskRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDiskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
