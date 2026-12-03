import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SubmitAttachmentStateChangesRequestSchema,
  SubmitAttachmentStateChangesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChangesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChanges: t.procedure
      .input(Schema.toStandardSchemaV1(SubmitAttachmentStateChangesRequestSchema))
      .output(Schema.toStandardSchemaV1(SubmitAttachmentStateChangesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
