import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CopyBackupToRegionRequestSchema, CopyBackupToRegionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceCopyBackupToRegionRouter = t.router({
  postXAmzTargetBaldrApiServiceCopyBackupToRegion: t.procedure
    .input(Schema.toStandardSchemaV1(CopyBackupToRegionRequestSchema))
    .output(Schema.toStandardSchemaV1(CopyBackupToRegionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
