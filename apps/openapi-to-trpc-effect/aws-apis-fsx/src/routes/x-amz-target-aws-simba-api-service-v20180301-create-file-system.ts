import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFileSystemRequestSchema, CreateFileSystemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystem: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFileSystemRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFileSystemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
