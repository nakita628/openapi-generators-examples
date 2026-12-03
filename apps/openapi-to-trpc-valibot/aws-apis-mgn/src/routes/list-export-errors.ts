import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListExportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListExportErrorsRouter = t.router({
  postListExportErrors: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        exportID: v.pipe(
          v.pipe(v.string(), v.regex(/^export-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('List export errors request export id.'),
        ),
      }),
    )
    .output(ListExportErrorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
