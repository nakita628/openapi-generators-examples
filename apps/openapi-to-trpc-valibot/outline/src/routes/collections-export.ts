import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const collectionsExportRouter = t.router({
  postCollectionsExport: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
