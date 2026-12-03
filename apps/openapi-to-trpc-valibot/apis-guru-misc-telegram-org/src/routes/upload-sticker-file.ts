import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const uploadStickerFileRouter = t.router({
  postUploadStickerFile: t.procedure
    .output(v.object({ ok: v.optional(v.boolean(), true), result: FileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
