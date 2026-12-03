import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  AttachmentPublicSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentPublicRouter = t.router({
  postAttachmentPublic: t.procedure
    .input(AttachmentPublicSchema)
    .output(AttachmentPublicCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentPublicAttachmentPublicUUIDContent: t.procedure
    .input(z.object({ 'attachment-publicUUID': z.string() }))
    .output(z.array(AttachmentPublicContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentPublicItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(AttachmentPublicReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
