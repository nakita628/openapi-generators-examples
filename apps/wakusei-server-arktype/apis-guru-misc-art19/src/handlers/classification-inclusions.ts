import { os } from '@orpc/server'
import { type } from 'arktype'

export const getClassificationInclusions = os
  .route({
    method: 'GET',
    path: '/classification_inclusions',
    tags: ['ClassificationInclusion'],
    summary: 'Get ClassificationInclusion records',
    description:
      'Classification Inclusions connect classifications with entities like series, episodes, or campaigns, amongst others.\n\nIn order to retrieve a set of classification inclusions, at least one of the following filter parameters must\nbe provided. Failing to do so renders a `400 Bad Request` response.\n\n- `ids[]`\n- `classified_id` and `classified_type`\n- `classified_id` and `classification_type`\n- `classification_id` and `classified_type`\n',
    successDescription: 'Success',
  })
  .input(
    type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'classification_id?': type('string.uuid'),
      'classification_type?': type(
        "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
      ),
      'classified_id?': type('string.uuid'),
      'classified_type?': type("'Series' | 'Season' | 'Episode'"),
      'q?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'classification_value' | 'created_at' | 'position'").array(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationInclusionsId = os
  .route({
    method: 'GET',
    path: '/classification_inclusions/{id}',
    tags: ['ClassificationInclusion'],
    summary: 'Get a specific classification inclusion',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
