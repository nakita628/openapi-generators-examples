import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePresignedNotebookUrlRequestSchema,
  CreatePresignedNotebookUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreatePresignedNotebookUrlRouter = t.router({
  postXAmzTargetAmazonAthenaCreatePresignedNotebookUrl: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePresignedNotebookUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePresignedNotebookUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
