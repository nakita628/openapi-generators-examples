import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePresignedNotebookUrlRequestSchema,
  CreatePresignedNotebookUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreatePresignedNotebookUrlRouter = t.router({
  postXAmzTargetAmazonAthenaCreatePresignedNotebookUrl: t.procedure
    .input(CreatePresignedNotebookUrlRequestSchema)
    .output(CreatePresignedNotebookUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
