import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceListRecordHistory =
  os.postXAmzTargetAWS242ServiceCatalogServiceListRecordHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
