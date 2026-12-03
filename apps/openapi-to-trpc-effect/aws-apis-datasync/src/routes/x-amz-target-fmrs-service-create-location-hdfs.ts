import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLocationHdfsRequestSchema, CreateLocationHdfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationHdfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationHdfs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationHdfsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationHdfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
