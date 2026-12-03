import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListImportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImportErrorsRouter = t.router({
  postListImportErrors: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        importID: v.pipe(
          v.pipe(v.string(), v.regex(/^import-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('List import errors request import id.'),
        ),
      }),
    )
    .output(ListImportErrorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
