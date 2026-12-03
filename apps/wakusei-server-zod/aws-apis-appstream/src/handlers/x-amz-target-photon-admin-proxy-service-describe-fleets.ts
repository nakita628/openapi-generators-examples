import { os } from '@orpc/server'
import { DescribeFleetsRequestSchema, DescribeFleetsResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeFleets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
    description:
      'Retrieves a list that describes one or more specified fleets, if the fleet names are provided. Otherwise, all fleets in the account are described.',
    successDescription: 'Success',
  })
  .input(DescribeFleetsRequestSchema)
  .output(DescribeFleetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
