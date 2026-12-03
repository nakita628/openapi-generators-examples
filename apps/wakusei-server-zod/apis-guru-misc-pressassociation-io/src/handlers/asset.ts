import { os } from '@orpc/server'
import * as z from 'zod'

export const getAsset = os
  .route({
    method: 'GET',
    path: '/asset',
    tags: ['Asset'],
    summary: 'Asset Collection',
    description: 'Return a collection of Assets.',
  })
  .input(
    z.object({
      updatedAfter: z
        .string()
        .regex(/date-time/)
        .default('2015-05-05T00:00:00.000Z')
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      aliases: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetAssetId = os
  .route({
    method: 'GET',
    path: '/asset/{assetId}',
    tags: ['Asset'],
    summary: 'Asset Detail',
    description: 'Return the content of the selected asset.',
  })
  .input(z.object({ assetId: z.string(), aliases: z.stringbool().default(true).exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetAssetIdContributor = os
  .route({
    method: 'GET',
    path: '/asset/{assetId}/contributor',
    tags: ['Asset'],
    summary: 'Asset Contributors',
    description: 'Return the contributors of the selected asset.',
  })
  .input(z.object({ assetId: z.string(), aliases: z.stringbool().default(true).exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
