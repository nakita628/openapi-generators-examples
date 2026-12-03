import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ReleaseFileSystemNfsV3LocksRequestSchema,
  ReleaseFileSystemNfsV3LocksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3LocksRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3Locks: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseFileSystemNfsV3LocksRequestSchema))
    .output(Schema.toStandardSchemaV1(ReleaseFileSystemNfsV3LocksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
