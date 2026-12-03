import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListDocumentMetadataHistoryRequestSchema,
  ListDocumentMetadataHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListDocumentMetadataHistoryRouter = t.router({
  postXAmzTargetAmazonSSMListDocumentMetadataHistory: t.procedure
    .input(Schema.toStandardSchemaV1(ListDocumentMetadataHistoryRequestSchema))
    .output(Schema.toStandardSchemaV1(ListDocumentMetadataHistoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
