import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult =
  os.postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
