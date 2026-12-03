import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const revisionsExportRouter = t.router({
  postRevisionsExport: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
    .output(
      z.object({
        data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
