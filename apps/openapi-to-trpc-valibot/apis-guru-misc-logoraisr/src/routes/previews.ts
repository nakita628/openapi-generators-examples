import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PreviewResponseSchema } from '../components'

const t = initTRPC.create()

export const previewsRouter = t.router({
  getPreviewsFileId: t.procedure
    .input(v.object({ file_id: v.string() }))
    .output(PreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
