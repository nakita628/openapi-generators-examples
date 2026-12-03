import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTimeseriesAssociateAliasAssetIdPropertyId =
  os.postTimeseriesAssociateAliasAssetIdPropertyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimeseriesDelete = os.postTimeseriesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimeseriesDescribe = os.getTimeseriesDescribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimeseriesDisassociateAliasAssetIdPropertyId =
  os.postTimeseriesDisassociateAliasAssetIdPropertyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimeseries = os.getTimeseries.handler(async ({ input }) => { throw new Error('Not implemented') })
