import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        status: AssetStatusQueryParamSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .input(z.object({ id: z.uuid().meta({ examples: ['00000000-0000-0000-0000-000000000000'] }) }))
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
    .output(z.array(AssetTypeSchema)),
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
