import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const collectionsExportRouter = t.router({
  postCollectionsExport: t.procedure
    .input(
      z.object({
        format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
        id: z.uuid(),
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
