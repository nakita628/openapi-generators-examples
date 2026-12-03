import { initTRPC, TRPCError } from '@trpc/server'
import {
  SubmitAttachmentStateChangesRequestSchema,
  SubmitAttachmentStateChangesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChangesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChanges: t.procedure
      .input(SubmitAttachmentStateChangesRequestSchema)
      .output(SubmitAttachmentStateChangesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
