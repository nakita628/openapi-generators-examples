import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeyDetailsResponseSchema,
  ApiKeyParamSchema,
  ApiKeyResponseSchema,
  ApiKeyUsageResponseSchema,
  ConfigParamSchema,
  ConfigResponseSchema,
  ConfigsResponseSchema,
  EndParamSchema,
  LicenseeParamSchema,
  LicenseeResponseSchema,
  LicenseesResponseSchema,
  LimitParamSchema,
  StartParamSchema,
  TagsParamSchema,
  UserTokenParamSchema,
} from '../components'

export const getKeysKey = os
  .route({
    method: 'GET',
    path: '/keys/{key}',
    tags: ['Keys'],
    summary: 'Availability',
    description:
      'Returns public information on key. Currently only returns whether the key is currently useable via the `available` property. Use this to discover if the key is useable before making further requests.\n\nYou may pass both API Keys (beginning `ak_`) and Sub-licensed Keys (beginning `sl_`).\n## Testing\n\nTo test your implementation of our API, you may use the following test keys.\n\n- **iddqd** Availability will return as `true`\n- **idkfa** Availability will return as `false`\n\n',
    successDescription: 'Success',
  })
  .input(z.object({ key: ApiKeyParamSchema }))
  .output(ApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyConfigs = os
  .route({
    method: 'GET',
    path: '/keys/{key}/configs',
    tags: ['Configs'],
    summary: 'List',
    description: 'Lists configurations associated with a key',
    successDescription: 'Success',
  })
  .input(z.object({ key: ApiKeyParamSchema, user_token: UserTokenParamSchema.exactOptional() }))
  .output(ConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeysKeyConfigs = os
  .route({
    method: 'POST',
    path: '/keys/{key}/configs',
    tags: ['Configs'],
    summary: 'Create',
    description: 'Create a config',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      user_token: UserTokenParamSchema.exactOptional(),
      name: z
        .string()
        .meta({
          description: 'A unique name to identify the configuration payload',
          examples: ['woocommerce'],
        }),
      payload: z
        .string()
        .meta({
          description: 'A serialised payload of up to `4096` characters',
          examples: ['{\n  "removeOrganisation": false\n}\n'],
        }),
    }),
  )
  .output(ConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyConfigsConfig = os
  .route({
    method: 'GET',
    path: '/keys/{key}/configs/{config}',
    tags: ['Configs'],
    summary: 'Retrieve',
    description: 'Retrieve config object by name',
    successDescription: 'Success',
  })
  .input(z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema }))
  .output(ConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeysKeyConfigsConfig = os
  .route({
    method: 'POST',
    path: '/keys/{key}/configs/{config}',
    tags: ['Configs'],
    summary: 'Update',
    description: 'Updates configuration object',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      config: ConfigParamSchema,
      user_token: UserTokenParamSchema.exactOptional(),
      payload: z
        .string()
        .meta({
          description: 'A serialised payload of up to `4096` characters',
          examples: ['{\n  "removeOrganisation": false\n}\n'],
        })
        .exactOptional(),
    }),
  )
  .output(ConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysKeyConfigsConfig = os
  .route({
    method: 'DELETE',
    path: '/keys/{key}/configs/{config}',
    tags: ['Configs'],
    summary: 'Delete',
    description: 'Permanently deletes a configuration object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      config: ConfigParamSchema,
      user_token: UserTokenParamSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z.literal(2000),
      message: z.literal('Success'),
      result: z.object({
        deleted: z
          .number()
          .min(0)
          .meta({ examples: [1] }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyDetails = os
  .route({
    method: 'GET',
    path: '/keys/{key}/details',
    tags: ['Keys'],
    summary: 'Details',
    description:
      'Returns private data on the key including remaining lookups, available datasets and usage limits.\n',
    successDescription: 'Success',
  })
  .input(z.object({ key: ApiKeyParamSchema, user_token: UserTokenParamSchema.exactOptional() }))
  .output(ApiKeyDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyLicensees = os
  .route({
    method: 'GET',
    path: '/keys/{key}/licensees',
    tags: ['Licensees'],
    summary: 'List',
    description: 'Returns a list of licensees for a key.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      starting_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      user_token: UserTokenParamSchema.exactOptional(),
      limit: LimitParamSchema.exactOptional(),
      query: z.string().exactOptional(),
    }),
  )
  .output(LicenseesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeysKeyLicensees = os
  .route({
    method: 'POST',
    path: '/keys/{key}/licensees',
    tags: ['Licensees'],
    summary: 'Create',
    description: 'Create a licensee for the specified API Key.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      user_token: UserTokenParamSchema.exactOptional(),
      address: z
        .string()
        .meta({
          description:
            "Licensee's first, second and third line address as well as post town concatenated by commas",
          examples: ['12 High Street, Manchester'],
        })
        .exactOptional(),
      daily: z
        .object({
          limit: z
            .number()
            .min(0)
            .meta({
              description:
                'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
              examples: [10000],
            })
            .exactOptional(),
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'Licensee individual or organisation name',
          examples: ['Qwerty Widgets Limited'],
        })
        .exactOptional(),
      postcode: z
        .string()
        .meta({ description: "Licensee's postcode", examples: ['ID1 1QD'] })
        .exactOptional(),
      whitelist: z
        .array(z.string().meta({ examples: ['https://www.example.com'] }))
        .meta({
          description: 'A list of allowed URLs. An empty list means that whitelisting is disabled',
        })
        .exactOptional(),
    }),
  )
  .output(LicenseeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyLicenseesLicensee = os
  .route({
    method: 'GET',
    path: '/keys/{key}/licensees/{licensee}',
    tags: ['Licensees'],
    summary: 'Retrieve',
    description: 'Returns licensee information as identified by the licensee key.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      licensee: LicenseeParamSchema,
      user_token: UserTokenParamSchema.exactOptional(),
    }),
  )
  .output(LicenseeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKeysKeyLicenseesLicensee = os
  .route({
    method: 'PUT',
    path: '/keys/{key}/licensees/{licensee}',
    tags: ['Licensees'],
    summary: 'Update',
    description: 'Update Licensee',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      licensee: LicenseeParamSchema,
      user_token: UserTokenParamSchema.exactOptional(),
      address: z
        .string()
        .meta({
          description:
            "Licensee's first, second and third line address as well as post town concatenated by commas",
          examples: ['12 High Street, Manchester'],
        })
        .exactOptional(),
      daily: z
        .object({
          limit: z
            .number()
            .min(0)
            .meta({
              description:
                'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
              examples: [10000],
            })
            .exactOptional(),
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'Licensee individual or organisation name',
          examples: ['Qwerty Widgets Limited'],
        })
        .exactOptional(),
      postcode: z
        .string()
        .meta({ description: "Licensee's postcode", examples: ['ID1 1QD'] })
        .exactOptional(),
      whitelist: z
        .array(z.string().meta({ examples: ['https://www.example.com'] }))
        .meta({
          description: 'A list of allowed URLs. An empty list means that whitelisting is disabled',
        })
        .exactOptional(),
    }),
  )
  .output(LicenseeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysKeyLicenseesLicensee = os
  .route({
    method: 'DELETE',
    path: '/keys/{key}/licensees/{licensee}',
    tags: ['Licensees'],
    summary: 'Cancel',
    description:
      'Cancels a licensee key. This renders a licensee unusable. This action can be reversed if you get in contact with us.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      licensee: LicenseeParamSchema,
      user_token: UserTokenParamSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z.literal(2000),
      message: z.literal('Success'),
      result: z.object({
        deleted: z
          .number()
          .min(0)
          .meta({ examples: [1] }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyLookups = os
  .route({
    method: 'GET',
    path: '/keys/{key}/lookups',
    tags: ['Keys'],
    summary: 'Logs (CSV)',
    description:
      'Reports lookup information on a key for paid lookups.\n\nThis method requires a `user_token`, which can be found on your [accounts page](https://ideal-postcodes.co.uk/account).\n\nA maximum interval of 90 days can be provided for analysis. If no start or end date is provided, the last 21 days will be used as the default interval.\n\n## Download Usage History (CSV)\n\n`GET /keys/:key/lookups`\n\nReturns a CSV download of lookups performed and associated information.\n\nNote that the Content-Type returned will be CSV (text/csv). For a non 200 response, the `Content-Type` will revert to JSON with the error code and message embedded.\n\n## Data Redaction\n\nPersonally Identifiable Data (PII) caught in this your usage log (including IP, search term and URL data) will be redacted on a weekly basis.\n\nBy default, PII will be redacted if it is older than 21 days. This timeframe can be configured from your dashboard.\n\nYou may prevent PII collection altogether by setting the interval to `0` days.\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      start: StartParamSchema.exactOptional(),
      end: EndParamSchema.exactOptional(),
      licensee: LicenseeParamSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyUsage = os
  .route({
    method: 'GET',
    path: '/keys/{key}/usage',
    tags: ['Keys'],
    summary: 'Usage Stats',
    description:
      'Reports the number of lookups consumed on a key for a range of days.\n\nA maximum interval of 90 days can be provided for analysis. If no start or end date is provided, the last 21 days will be used as the default interval.\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: ApiKeyParamSchema,
      start: StartParamSchema.exactOptional(),
      end: EndParamSchema.exactOptional(),
      tags: TagsParamSchema.exactOptional(),
      licensee: LicenseeParamSchema.exactOptional(),
    }),
  )
  .output(ApiKeyUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
