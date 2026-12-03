import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin =
  os.postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
