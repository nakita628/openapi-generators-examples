import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonAthenaUpdateDataCatalog =
  os.postXAmzTargetAmazonAthenaUpdateDataCatalog.handler(async ({ input }) => { throw new Error('Not implemented') })
