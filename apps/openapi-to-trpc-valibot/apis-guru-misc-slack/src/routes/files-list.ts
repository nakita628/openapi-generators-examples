import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsFileSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const filesListRouter = t.router({
  getFilesList: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          user: v.string(),
          channel: v.string(),
          ts_from: v.number(),
          ts_to: v.number(),
          types: v.string(),
          count: v.string(),
          page: v.string(),
          show_files_hidden_by_limit: v.boolean(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({
          files: v.pipe(
            v.array(ObjsFileSchema),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          paging: ObjsPagingSchema,
        }),
        v.description('Schema for successful response from files.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
