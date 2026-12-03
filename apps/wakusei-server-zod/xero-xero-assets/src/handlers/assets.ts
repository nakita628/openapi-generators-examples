import { os } from '@orpc/server'
import * as z from 'zod'
import { AssetSchema, AssetStatusQueryParamSchema, AssetsSchema } from '../components'

export const getAssets = os
  .route({
    method: 'GET',
    path: '/Assets',
    tags: ['Asset'],
    summary: 'searches fixed asset',
    description:
      'By passing in the appropriate options, you can search for available fixed asset in the system',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      status: AssetStatusQueryParamSchema,
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [5] })
        .exactOptional(),
      orderBy: z
        .enum([
          'AssetType',
          'AssetName',
          'AssetNumber',
          'PurchaseDate',
          'PurchasePrice',
          'DisposalDate',
          'DisposalPrice',
        ])
        .meta({ examples: ['AssetName'] })
        .exactOptional(),
      sortDirection: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
      filterBy: z
        .string()
        .meta({ examples: ['Company Car'] })
        .exactOptional(),
    }),
  )
  .output(AssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssets = os
  .route({
    method: 'POST',
    path: '/Assets',
    tags: ['Asset'],
    summary: 'adds a fixed asset',
    description: 'Adds an asset to the system',
    successDescription: 'return single object - create new asset',
  })
  .input(AssetSchema)
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsId = os
  .route({
    method: 'GET',
    path: '/Assets/{id}',
    tags: ['Asset'],
    summary: 'Retrieves fixed asset by id',
    description:
      'By passing in the appropriate asset id, you can search for\na specific fixed asset in the system\n',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['00000000-0000-0000-0000-000000000000'] }) }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
