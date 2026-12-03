import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const pqRouter = t.router({
  postPqTableSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          table: Schema.String,
          query: Schema.Struct({
            percolate: Schema.Struct({}).annotate({
              description: 'Object representing the document to percolate',
            }),
          }).annotate({
            jsonSchemaExamples: [{ percolate: { document: { title: 'some text to match' } } }],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
