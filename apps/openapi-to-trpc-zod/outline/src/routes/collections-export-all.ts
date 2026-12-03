import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const collectionsExportAllRouter = t.router({
  postCollectionsExportAll: t.procedure
    .input(
      z.object({
        format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
        includeAttachments: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include attachments in the export.' })
          .exactOptional(),
        includePrivate: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include private collections in the export.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
