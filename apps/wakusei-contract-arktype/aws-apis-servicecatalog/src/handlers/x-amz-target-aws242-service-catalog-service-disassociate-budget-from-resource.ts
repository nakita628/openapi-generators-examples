import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource =
  os.postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
