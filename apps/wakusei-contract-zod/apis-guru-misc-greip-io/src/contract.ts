import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getBulkLookup: oc
    .route({
      method: 'GET',
      path: '/BulkLookup',
      description: 'BulkLookup endpoint: Returns the geolocation data of multiple IP Addresses.',
    })
    .input(
      z.object({
        key: z
          .string()
          .meta({
            examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            externalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
        ips: z
          .string()
          .meta({
            examples: ['1.1.1.1,2.2.2.2'],
            externalDocs: {
              description: 'Greip API - Bulk Lookup',
              url: 'https://docs.greip.io/methods/bulk-lookup',
            },
          }),
        params: z
          .string()
          .meta({
            examples: ['currency'],
            externalDocs: {
              description: 'Greip API - Custom Modules Response',
              url: 'https://docs.greip.io/options/custom-modules-response',
            },
          })
          .exactOptional(),
        lang: z
          .string()
          .meta({
            examples: ['AR'],
            externalDocs: {
              description: 'Greip API - Localization',
              url: 'https://docs.greip.io/options/localization',
            },
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            examples: ['XML'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          })
          .exactOptional(),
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
      z.object({
        key: z
          .string()
          .meta({
            examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            externalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
        CountryCode: z.string().meta({ examples: ['PS'] }),
        params: z
          .string()
          .meta({
            examples: ['language'],
            externalDocs: {
              description: 'Greip API - Country - Possible Param',
              url: 'https://docs.greip.io/methods/country-data-api#possible-param',
            },
          })
          .exactOptional(),
        lang: z
          .string()
          .meta({
            examples: ['AR'],
            externalDocs: {
              description: 'Greip API - Localization',
              url: 'https://docs.greip.io/options/localization',
            },
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            examples: ['XML'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          })
          .exactOptional(),
      }),
    ),
  getGeoIP: oc
    .route({
      method: 'GET',
      path: '/GeoIP',
      description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
    })
    .input(
      z.object({
        key: z
          .string()
          .meta({
            examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            externalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
        params: z
          .string()
          .meta({
            examples: ['currency'],
            externalDocs: {
              description: 'Greip API - Custom Modules Response',
              url: 'https://docs.greip.io/options/custom-modules-response',
            },
          })
          .exactOptional(),
        lang: z
          .string()
          .meta({
            examples: ['AR'],
            externalDocs: {
              description: 'Greip API - Localization',
              url: 'https://docs.greip.io/options/localization',
            },
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            examples: ['XML'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          })
          .exactOptional(),
      }),
    ),
  getIPLookup: oc
    .route({
      method: 'GET',
      path: '/IPLookup',
      description: 'IPLookup endpoint: Returns the geolocation data of a specific IP Address.',
    })
    .input(
      z.object({
        key: z
          .string()
          .meta({
            examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            externalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
        ip: z
          .string()
          .meta({
            examples: ['1.1.1.1'],
            externalDocs: {
              description: 'Greip API - Lookup IP Address',
              url: 'https://docs.greip.io/methods/lookup-ip-address',
            },
          }),
        params: z
          .string()
          .meta({
            examples: ['currency'],
            externalDocs: {
              description: 'Greip API - Custom Modules Response',
              url: 'https://docs.greip.io/options/custom-modules-response',
            },
          })
          .exactOptional(),
        lang: z
          .string()
          .meta({
            examples: ['AR'],
            externalDocs: {
              description: 'Greip API - Localization',
              url: 'https://docs.greip.io/options/localization',
            },
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            examples: ['XML'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          })
          .exactOptional(),
      }),
    ),
  getBadWords: oc
    .route({
      method: 'GET',
      path: '/badWords',
      description: 'badWords endpoint: Detects whether user inputs contain profanity or not.',
    })
    .input(
      z.object({
        key: z
          .string()
          .meta({
            examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            externalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
        text: z.string().meta({ examples: ['This is a sample text without profanity!'] }),
        listBadWords: z
          .string()
          .meta({ examples: ['no'] })
          .exactOptional(),
        scoreOnly: z
          .string()
          .meta({ examples: ['no'] })
          .exactOptional(),
        format: z
          .string()
          .meta({
            examples: ['JSON'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          })
          .exactOptional(),
      }),
    ),
}
