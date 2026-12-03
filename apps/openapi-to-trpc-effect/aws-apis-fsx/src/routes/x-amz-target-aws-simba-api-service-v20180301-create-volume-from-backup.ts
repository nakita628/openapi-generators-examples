import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateVolumeFromBackupRequestSchema,
  CreateVolumeFromBackupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVolumeFromBackupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVolumeFromBackupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
