import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateLocationHdfsRequestSchema, UpdateLocationHdfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationHdfsRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationHdfs: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLocationHdfsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLocationHdfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
