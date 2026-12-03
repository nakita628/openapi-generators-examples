import { os } from '@orpc/server'
import * as v from 'valibot'

export const getIPLookup = os
  .route({
    method: 'GET',
    path: '/IPLookup',
    description: 'IPLookup endpoint: Returns the geolocation data of a specific IP Address.',
  })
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
      ip: v.pipe(
        v.string(),
        v.metadata({
          examples: ['1.1.1.1'],
          externalDocs: {
            description: 'Greip API - Lookup IP Address',
            url: 'https://docs.greip.io/methods/lookup-ip-address',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
