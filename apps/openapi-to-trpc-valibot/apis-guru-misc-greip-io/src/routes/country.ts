import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const CountryRouter = t.router({
  getCountry: t.procedure
    .input(
      v.object({
        key: v.pipe(
          v.string(),
          v.metadata({
            examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            externalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
        ),
        CountryCode: v.pipe(v.string(), v.metadata({ examples: ['PS'] })),
        params: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['language'],
              externalDocs: {
                description: 'Greip API - Country - Possible Param',
                url: 'https://docs.greip.io/methods/country-data-api#possible-param',
              },
            }),
          ),
        ),
        lang: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['AR'],
              externalDocs: {
                description: 'Greip API - Localization',
                url: 'https://docs.greip.io/options/localization',
              },
            }),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['XML'],
              externalDocs: {
                description: 'Greip API - Response Format',
                url: 'https://docs.greip.io/options/response-format',
              },
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
