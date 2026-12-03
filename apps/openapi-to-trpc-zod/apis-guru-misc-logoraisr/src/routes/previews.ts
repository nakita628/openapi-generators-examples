import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PreviewResponseSchema } from '../components'

const t = initTRPC.create()

export const previewsRouter = t.router({
  getPreviewsFileId: t.procedure
    .input(z.object({ file_id: z.string() }))
    .output(PreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
