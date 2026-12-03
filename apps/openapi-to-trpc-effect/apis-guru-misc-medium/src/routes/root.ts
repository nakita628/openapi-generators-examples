import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developer: Schema.optionalKey(
            Schema.String.annotate({
              description: "Full name of the API's developer",
              jsonSchemaExamples: ['Nishu Jain'],
            }),
          ),
          documentation: Schema.optionalKey(
            Schema.String.annotate({
              description: "Link to the Medium API's documentation",
              jsonSchemaExamples: ['https://docs.mediumapi.com'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email ID of the developer',
              jsonSchemaExamples: ['nishu@mediumapi.com'],
            }),
          ),
          linkedin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'LinkedIn Page URL',
              jsonSchemaExamples: ['https://www.linkedin.com/company/medium-api'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Full name of the API',
              jsonSchemaExamples: ['Medium API'],
            }),
          ),
          twitter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Twitter Profile URL',
              jsonSchemaExamples: ['https://twitter.com/medium_api'],
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: "Link to the Medium API's website",
              jsonSchemaExamples: ['https://mediumapi.com'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
