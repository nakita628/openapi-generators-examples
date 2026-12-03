import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UploadMediaSchema } from '../components'

const t = initTRPC.create()

export const whatsappMediaRouter = t.router({
  postWhatsappMedia: t.procedure
    .output(v.partial(v.object({ data: v.array(UploadMediaSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappMediaWhatsappUserIdMediaId: t.procedure
    .input(v.object({ whatsapp_user_id: v.string(), media_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhatsappMediaWhatsappUserIdMediaId: t.procedure
    .input(v.object({ whatsapp_user_id: v.string(), media_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
