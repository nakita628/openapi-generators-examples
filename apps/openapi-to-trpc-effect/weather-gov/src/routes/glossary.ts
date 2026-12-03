import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossary: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@context': Schema.optionalKey(JsonLdContextSchema),
          glossary: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                term: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The term being defined' }),
                ),
                definition: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A definition for the term' }),
                ),
              }),
            ).annotate({ description: 'A list of glossary terms' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
