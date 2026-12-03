import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const collectionsExportAllRouter = t.router({
  postCollectionsExportAll: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
        includeAttachments: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include attachments in the export.'),
        ),
        includePrivate: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include private collections in the export.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
