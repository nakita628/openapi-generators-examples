import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource =
  os.postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
