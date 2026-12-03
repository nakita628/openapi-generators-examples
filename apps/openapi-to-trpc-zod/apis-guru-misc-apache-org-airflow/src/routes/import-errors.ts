import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImportErrorCollectionSchema, ImportErrorSchema } from '../components'

const t = initTRPC.create()

export const importErrorsRouter = t.router({
  getImportErrors: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(ImportErrorCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportErrorsImportErrorId: t.procedure
    .input(z.object({ import_error_id: z.int() }))
    .output(ImportErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
