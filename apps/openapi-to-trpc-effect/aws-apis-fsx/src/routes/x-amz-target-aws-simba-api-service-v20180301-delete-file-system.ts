import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFileSystemRequestSchema, DeleteFileSystemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystem: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFileSystemRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFileSystemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
