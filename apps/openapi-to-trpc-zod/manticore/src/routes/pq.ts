import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const pqRouter = t.router({
  postPqTableSearch: t.procedure
    .input(
      z.object({
        table: z.string(),
        query: z
          .looseObject({
            percolate: z
              .object({})
              .meta({ description: 'Object representing the document to percolate' }),
          })
          .meta({ examples: [{ percolate: { document: { title: 'some text to match' } } }] }),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
