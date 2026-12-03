import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const BulkLookupRouter = t.router({
  getBulkLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({
            jsonSchemaExamples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            jsonSchemaExternalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
          ips: Schema.String.annotate({
            jsonSchemaExamples: ['1.1.1.1,2.2.2.2'],
            jsonSchemaExternalDocs: {
              description: 'Greip API - Bulk Lookup',
              url: 'https://docs.greip.io/methods/bulk-lookup',
            },
          }),
          params: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['currency'],
              jsonSchemaExternalDocs: {
                description: 'Greip API - Custom Modules Response',
                url: 'https://docs.greip.io/options/custom-modules-response',
              },
            }),
          ),
          lang: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['AR'],
              jsonSchemaExternalDocs: {
                description: 'Greip API - Localization',
                url: 'https://docs.greip.io/options/localization',
              },
            }),
          ),
          format: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['XML'],
              jsonSchemaExternalDocs: {
                description: 'Greip API - Response Format',
                url: 'https://docs.greip.io/options/response-format',
              },
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
