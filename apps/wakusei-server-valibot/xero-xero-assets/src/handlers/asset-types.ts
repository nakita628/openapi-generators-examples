import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssetTypeSchema } from '../components'

export const getAssetTypes = os
  .route({
    method: 'GET',
    path: '/AssetTypes',
    tags: ['Asset'],
    summary: 'searches fixed asset types',
    description:
      'By passing in the appropriate options, you can search for available fixed asset types in the system',
    successDescription: 'search results matching criteria',
  })
  .output(v.array(AssetTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetTypes = os
  .route({
    method: 'POST',
    path: '/AssetTypes',
    tags: ['Asset'],
    summary: 'adds a fixed asset type',
    description: 'Adds an fixed asset type to the system',
    successDescription: 'results single object -  created fixed type',
  })
  .input(AssetTypeSchema)
  .output(AssetTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
