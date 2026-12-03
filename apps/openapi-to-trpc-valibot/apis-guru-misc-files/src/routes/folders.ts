import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFoldersPath: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        path: v.string(),
        filter: v.optional(v.string()),
        preview_size: v.optional(v.string()),
        search: v.optional(v.string()),
        search_all: v.optional(v.boolean()),
        with_previews: v.optional(v.boolean()),
        with_priority_color: v.optional(v.boolean()),
      }),
    )
    .output(v.array(FileEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
