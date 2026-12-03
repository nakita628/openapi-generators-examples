import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { HolidaySchema, ProvinceSchema } from './components'

export const contract = {
  getApiV1: oc
    .route({
      method: 'GET',
      path: '/api/v1',
      tags: ['info'],
      summary: 'root',
      description: 'Returns a welcome message.',
    })
    .output(
      v.partial(
        v.object({
          _links: v.partial(
            v.object({
              holidays: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('Domain to get all holidays'),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/holidays'] }),
                  ),
                }),
              ),
              provinces: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('Domain to get all provinces'),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/provinces'] }),
                  ),
                }),
              ),
              self: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('Root domain'),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/'] }),
                  ),
                }),
              ),
              spec: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/spec'] }),
                  ),
                }),
              ),
            }),
          ),
          message: v.pipe(
            v.string(),
            v.description('A welcome message'),
            v.metadata({ examples: ['Hello / Bonjour!'] }),
          ),
        }),
      ),
    ),
  getApiV1Holidays: oc
    .route({
      method: 'GET',
      path: '/api/v1/holidays',
      tags: ['holidays'],
      summary: 'Get all holidays',
      description:
        'Returns Canadian public holidays. Each holiday lists the regions that observe it.',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2016),
                v.maxValue(2029),
              ),
              '2023',
            ),
            v.metadata({ default: 2023 }),
          ),
        ),
        federal: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.picklist(['1', '0', 'true', 'false']),
          ),
        ),
        optional: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ holidays: v.array(HolidaySchema) }))),
  getApiV1HolidaysHolidayId: oc
    .route({
      method: 'GET',
      path: '/api/v1/holidays/{holidayId}',
      tags: ['holidays'],
      summary: 'Get a holiday by id',
      description:
        'Returns one Canadian statutory holiday by integer id. Returns a 404 response for invalid ids.',
    })
    .input(
      v.object({
        holidayId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 32 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(32),
          ),
          v.metadata({ examples: [2] }),
        ),
        year: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2016),
                v.maxValue(2029),
              ),
              '2023',
            ),
            v.metadata({ default: 2023 }),
          ),
        ),
        optional: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ holiday: HolidaySchema }))),
  getApiV1Provinces: oc
    .route({
      method: 'GET',
      path: '/api/v1/provinces',
      tags: ['provinces'],
      summary: 'Get all provinces',
      description:
        'Returns provinces and territories in Canada. Each province or territory lists its associated holidays.',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2016),
                v.maxValue(2029),
              ),
              '2023',
            ),
            v.metadata({ default: 2023 }),
          ),
        ),
        optional: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ provinces: v.array(ProvinceSchema) }))),
  getApiV1ProvincesProvinceId: oc
    .route({
      method: 'GET',
      path: '/api/v1/provinces/{provinceId}',
      tags: ['provinces'],
      summary: 'Get a province or territory by abbreviation',
      description:
        'Returns a Canadian province or territory with its associated holidays. Returns a 404 response for invalid abbreviations.',
    })
    .input(
      v.object({
        provinceId: v.pipe(
          v.picklist([
            'AB',
            'BC',
            'MB',
            'NB',
            'NL',
            'NS',
            'NT',
            'NU',
            'ON',
            'PE',
            'QC',
            'SK',
            'YT',
          ]),
          v.metadata({ examples: ['MB'] }),
        ),
        year: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2016),
                v.maxValue(2029),
              ),
              '2023',
            ),
            v.metadata({ default: 2023 }),
          ),
        ),
        optional: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ province: ProvinceSchema }))),
  getApiV1Spec: oc.route({
    method: 'GET',
    path: '/api/v1/spec',
    tags: ['info'],
    summary: 'Get JSON schema',
    description: 'Gets the schema for the JSON API as a yaml file.',
  }),
}
