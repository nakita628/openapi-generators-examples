import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { EventSchema } from './components'

export const contract = {
  getQueryJson: oc
    .route({
      method: 'GET',
      path: '/query.json',
      tags: ['Events'],
      summary: 'Geographic API',
      description: 'Geographic API',
      successDescription: 'An array of events',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        latitude: v.optional(v.string()),
        longitude: v.optional(v.string()),
        elevation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sw: v.optional(v.string()),
        query: v.optional(v.string()),
        filter: v.optional(v.string()),
        date_range: v.optional(v.string()),
        facets: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        sort: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ results: v.array(EventSchema) }))),
}
