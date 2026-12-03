import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RelatedSearchesResponseSchema } from '../components'

const t = initTRPC.create()

export const relatedSearchesRouter = t.router({
  getRelatedSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['evergrande'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelatedSearchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
