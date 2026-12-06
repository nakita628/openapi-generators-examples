import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      status: AssetStatusQueryParamSchema,
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', examples: [1] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', examples: [5] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
      orderBy: v.optional(
        v.pipe(
          v.picklist([
            'AssetType',
            'AssetName',
            'AssetNumber',
            'PurchaseDate',
            'PurchasePrice',
            'DisposalDate',
            'DisposalPrice',
          ]),
          v.metadata({ examples: ['AssetName'] }),
        ),
      ),
      sortDirection: v.optional(
        v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['ASC'] })),
      ),
      filterBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Company Car'] }))),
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
