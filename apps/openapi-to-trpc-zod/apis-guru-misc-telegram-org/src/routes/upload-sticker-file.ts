import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const uploadStickerFileRouter = t.router({
  postUploadStickerFile: t.procedure
    .output(z.object({ ok: z.boolean().default(true), result: FileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
