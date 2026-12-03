import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getBulkLookup: oc
    .route({
      method: 'GET',
      path: '/BulkLookup',
      description: 'BulkLookup endpoint: Returns the geolocation data of multiple IP Addresses.',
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
        ips: v.pipe(
          v.string(),
          v.metadata({
            examples: ['1.1.1.1,2.2.2.2'],
            externalDocs: {
              description: 'Greip API - Bulk Lookup',
              url: 'https://docs.greip.io/methods/bulk-lookup',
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
    ),
  getCountry: oc
    .route({
      method: 'GET',
      path: '/Country',
      description:
        'Country endpoint: Returns the information of a specific country by passing the `countrCode`.',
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
    ),
  getGeoIP: oc
    .route({
      method: 'GET',
      path: '/GeoIP',
      description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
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
    ),
  getIPLookup: oc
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
    ),
  getBadWords: oc
    .route({
      method: 'GET',
      path: '/badWords',
      description: 'badWords endpoint: Detects whether user inputs contain profanity or not.',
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
        text: v.pipe(
          v.string(),
          v.metadata({ examples: ['This is a sample text without profanity!'] }),
        ),
        listBadWords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['no'] }))),
        scoreOnly: v.optional(v.pipe(v.string(), v.metadata({ examples: ['no'] }))),
        format: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['JSON'],
              externalDocs: {
                description: 'Greip API - Response Format',
                url: 'https://docs.greip.io/options/response-format',
              },
            }),
          ),
        ),
      }),
    ),
}
