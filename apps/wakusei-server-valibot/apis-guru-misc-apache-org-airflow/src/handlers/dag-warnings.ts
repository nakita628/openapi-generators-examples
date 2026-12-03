import { os } from '@orpc/server'
import * as v from 'valibot'
import { DagWarningCollectionSchema } from '../components'

export const getDagWarnings = os
  .route({
    method: 'GET',
    path: '/dagWarnings',
    tags: ['DagWarning'],
    summary: 'List dag warnings',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.optional(v.string()),
      warning_type: v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
    }),
  )
  .output(DagWarningCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
