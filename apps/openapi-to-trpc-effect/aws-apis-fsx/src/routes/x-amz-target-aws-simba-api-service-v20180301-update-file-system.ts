import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFileSystemRequestSchema, UpdateFileSystemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystem: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFileSystemRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFileSystemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
