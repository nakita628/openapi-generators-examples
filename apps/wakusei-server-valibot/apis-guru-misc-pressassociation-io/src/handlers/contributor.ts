import { os } from '@orpc/server'
import * as v from 'valibot'

export const getContributor = os
  .route({
    method: 'GET',
    path: '/contributor',
    tags: ['Contributor'],
    summary: 'Contributor Collection',
    description: 'Return a collection of Contributors.',
  })
  .input(
    v.object({
      updatedAfter: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00.000Z'),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContributorContributorId = os
  .route({
    method: 'GET',
    path: '/contributor/{contributorId}',
    tags: ['Contributor'],
    summary: 'Contributor Detail',
    description: 'Return the content of the selected contributor.',
  })
  .input(
    v.object({
      contributorId: v.string(),
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
