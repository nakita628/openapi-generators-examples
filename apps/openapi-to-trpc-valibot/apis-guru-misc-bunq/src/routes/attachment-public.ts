import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ 'attachment-publicUUID': v.string() }))
    .output(v.array(AttachmentPublicContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentPublicItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(AttachmentPublicReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
