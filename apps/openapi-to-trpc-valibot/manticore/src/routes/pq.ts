import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const pqRouter = t.router({
  postPqTableSearch: t.procedure
    .input(
      v.object({
        table: v.string(),
        query: v.pipe(
          v.looseObject({
            percolate: v.pipe(
              v.object({}),
              v.description('Object representing the document to percolate'),
            ),
          }),
          v.metadata({ examples: [{ percolate: { document: { title: 'some text to match' } } }] }),
        ),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
