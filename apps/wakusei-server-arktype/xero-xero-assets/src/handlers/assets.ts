import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      status: AssetStatusQueryParamSchema,
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?': type(
        "'AssetType' | 'AssetName' | 'AssetNumber' | 'PurchaseDate' | 'PurchasePrice' | 'DisposalDate' | 'DisposalPrice'",
      ),
      'sortDirection?': type("'asc' | 'desc'"),
      'filterBy?': type('string'),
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
  .input(type({ id: type('string.uuid') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
