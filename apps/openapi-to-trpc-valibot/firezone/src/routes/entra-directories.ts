import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntraDirectoryListResponseSchema, EntraDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const entraDirectoriesRouter = t.router({
  getEntraDirectories: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(EntraDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntraDirectoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EntraDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
