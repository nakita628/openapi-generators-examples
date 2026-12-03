import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const GeoIPRouter = t.router({
  getGeoIP: t.procedure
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
        params: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['currency'],
              externalDocs: {
                description: 'Greip API - Custom Modules Response',
                url: 'https://docs.greip.io/options/custom-modules-response',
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
