import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      'ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      classification_id: z.uuid().exactOptional(),
      classification_type: z
        .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
        .exactOptional(),
      classified_id: z.uuid().exactOptional(),
      classified_type: z.enum(['Series', 'Season', 'Episode']).exactOptional(),
      q: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['classification_value', 'created_at', 'position'])),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
