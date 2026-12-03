import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource =
  os.postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
