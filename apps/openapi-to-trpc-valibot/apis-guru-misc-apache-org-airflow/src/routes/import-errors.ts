import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImportErrorCollectionSchema, ImportErrorSchema } from '../components'

const t = initTRPC.create()

export const importErrorsRouter = t.router({
  getImportErrors: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
      }),
    )
    .output(ImportErrorCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportErrorsImportErrorId: t.procedure
    .input(v.object({ import_error_id: v.pipe(v.number(), v.integer()) }))
    .output(ImportErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
