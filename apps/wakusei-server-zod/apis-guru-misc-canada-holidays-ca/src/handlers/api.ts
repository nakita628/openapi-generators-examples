import { os } from '@orpc/server'
import * as z from 'zod'
import { HolidaySchema, ProvinceSchema } from '../components'

export const getApiV1 = os
  .route({
    method: 'GET',
    path: '/api/v1',
    tags: ['info'],
    summary: 'root',
    description: 'Returns a welcome message.',
  })
  .output(
    z.object({
      _links: z
        .object({
          holidays: z
            .object({
              href: z
                .string()
                .meta({
                  description: 'Domain to get all holidays',
                  examples: ['https://canada-holidays.ca/api/v1/holidays'],
                })
                .exactOptional(),
            })
            .exactOptional(),
          provinces: z
            .object({
              href: z
                .string()
                .meta({
                  description: 'Domain to get all provinces',
                  examples: ['https://canada-holidays.ca/api/v1/provinces'],
                })
                .exactOptional(),
            })
            .exactOptional(),
          self: z
            .object({
              href: z
                .string()
                .meta({
                  description: 'Root domain',
                  examples: ['https://canada-holidays.ca/api/v1/'],
                })
                .exactOptional(),
            })
            .exactOptional(),
          spec: z
            .object({
              href: z
                .string()
                .meta({ examples: ['https://canada-holidays.ca/api/v1/spec'] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ description: 'A welcome message', examples: ['Hello / Bonjour!'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Holidays = os
  .route({
    method: 'GET',
    path: '/api/v1/holidays',
    tags: ['holidays'],
    summary: 'Get all holidays',
    description:
      'Returns Canadian public holidays. Each holiday lists the regions that observe it.',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(2016).max(2029),
            )
            .default(2023),
        )
        .exactOptional(),
      federal: z
        .preprocess((val) => (val === '' ? undefined : val), z.enum(['1', '0', 'true', 'false']))
        .exactOptional(),
      optional: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['1', '0', 'true', 'false']).default('false'),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ holidays: z.array(HolidaySchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HolidaysHolidayId = os
  .route({
    method: 'GET',
    path: '/api/v1/holidays/{holidayId}',
    tags: ['holidays'],
    summary: 'Get a holiday by id',
    description:
      'Returns one Canadian statutory holiday by integer id. Returns a 404 response for invalid ids.',
  })
  .input(
    z.object({
      holidayId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(32),
        )
        .meta({ examples: [2] }),
      year: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(2016).max(2029),
            )
            .default(2023),
        )
        .exactOptional(),
      optional: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['1', '0', 'true', 'false']).default('false'),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ holiday: HolidaySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Provinces = os
  .route({
    method: 'GET',
    path: '/api/v1/provinces',
    tags: ['provinces'],
    summary: 'Get all provinces',
    description:
      'Returns provinces and territories in Canada. Each province or territory lists its associated holidays.',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(2016).max(2029),
            )
            .default(2023),
        )
        .exactOptional(),
      optional: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['1', '0', 'true', 'false']).default('false'),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ provinces: z.array(ProvinceSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProvincesProvinceId = os
  .route({
    method: 'GET',
    path: '/api/v1/provinces/{provinceId}',
    tags: ['provinces'],
    summary: 'Get a province or territory by abbreviation',
    description:
      'Returns a Canadian province or territory with its associated holidays. Returns a 404 response for invalid abbreviations.',
  })
  .input(
    z.object({
      provinceId: z
        .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
        .meta({ examples: ['MB'] }),
      year: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(2016).max(2029),
            )
            .default(2023),
        )
        .exactOptional(),
      optional: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['1', '0', 'true', 'false']).default('false'),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ province: ProvinceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Spec = os
  .route({
    method: 'GET',
    path: '/api/v1/spec',
    tags: ['info'],
    summary: 'Get JSON schema',
    description: 'Gets the schema for the JSON API as a yaml file.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
