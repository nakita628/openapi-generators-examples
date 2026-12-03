import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AssetSchema,
  AssetStatusQueryParamSchema,
  AssetTypeSchema,
  AssetsSchema,
  SettingSchema,
} from './components'

export const contract = {
  getAssets: oc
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
    .output(AssetsSchema),
  postAssets: oc
    .route({
      method: 'POST',
      path: '/Assets',
      tags: ['Asset'],
      summary: 'adds a fixed asset',
      description: 'Adds an asset to the system',
      successDescription: 'return single object - create new asset',
    })
    .input(AssetSchema)
    .output(AssetSchema),
  getAssetsId: oc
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
    .output(AssetSchema),
  getAssetTypes: oc
    .route({
      method: 'GET',
      path: '/AssetTypes',
      tags: ['Asset'],
      summary: 'searches fixed asset types',
      description:
        'By passing in the appropriate options, you can search for available fixed asset types in the system',
      successDescription: 'search results matching criteria',
    })
    .output(type(AssetTypeSchema).array()),
  postAssetTypes: oc
    .route({
      method: 'POST',
      path: '/AssetTypes',
      tags: ['Asset'],
      summary: 'adds a fixed asset type',
      description: 'Adds an fixed asset type to the system',
      successDescription: 'results single object -  created fixed type',
    })
    .input(AssetTypeSchema)
    .output(AssetTypeSchema),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/Settings',
      tags: ['Asset'],
      summary: 'searches fixed asset settings',
      description:
        'By passing in the appropriate options, you can search for available fixed asset types in the system',
      successDescription: 'search results matching criteria',
    })
    .output(SettingSchema),
}
