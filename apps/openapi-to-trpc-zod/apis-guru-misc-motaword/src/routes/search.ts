import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AsyncOperationStatusSchema, SearchEverywhereResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        query: z.string(),
        'include[]': z.array(z.enum(['projects', 'documents', 'strings'])).exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
      }),
    )
    .output(SearchEverywhereResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchDocumentsReindex: t.procedure.output(AsyncOperationStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchDocumentsReindexStatus: t.procedure
    .input(z.object({ async_request_key: z.string() }))
    .output(AsyncOperationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
