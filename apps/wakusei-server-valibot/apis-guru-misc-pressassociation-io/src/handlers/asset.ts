import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAsset = os
  .route({
    method: 'GET',
    path: '/asset',
    tags: ['Asset'],
    summary: 'Asset Collection',
    description: 'Return a collection of Assets.',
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

export const getAssetAssetId = os
  .route({
    method: 'GET',
    path: '/asset/{assetId}',
    tags: ['Asset'],
    summary: 'Asset Detail',
    description: 'Return the content of the selected asset.',
  })
  .input(
    v.object({
      assetId: v.string(),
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

export const getAssetAssetIdContributor = os
  .route({
    method: 'GET',
    path: '/asset/{assetId}/contributor',
    tags: ['Asset'],
    summary: 'Asset Contributors',
    description: 'Return the contributors of the selected asset.',
  })
  .input(
    v.object({
      assetId: v.string(),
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
