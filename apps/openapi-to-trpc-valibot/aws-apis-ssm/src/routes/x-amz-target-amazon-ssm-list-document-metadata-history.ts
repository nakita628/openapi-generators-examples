import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListDocumentMetadataHistoryRequestSchema,
  ListDocumentMetadataHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListDocumentMetadataHistoryRouter = t.router({
  postXAmzTargetAmazonSSMListDocumentMetadataHistory: t.procedure
    .input(ListDocumentMetadataHistoryRequestSchema)
    .output(ListDocumentMetadataHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
