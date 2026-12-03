import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UploadMediaSchema } from '../components'

const t = initTRPC.create()

export const whatsappMediaRouter = t.router({
  postWhatsappMedia: t.procedure
    .output(z.object({ data: z.array(UploadMediaSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappMediaWhatsappUserIdMediaId: t.procedure
    .input(z.object({ whatsapp_user_id: z.string(), media_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhatsappMediaWhatsappUserIdMediaId: t.procedure
    .input(z.object({ whatsapp_user_id: z.string(), media_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
