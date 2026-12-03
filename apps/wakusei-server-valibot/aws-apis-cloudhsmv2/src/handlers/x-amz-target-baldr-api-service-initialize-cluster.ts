import { os } from '@orpc/server'
import { InitializeClusterRequestSchema, InitializeClusterResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceInitializeCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.InitializeCluster',
    description:
      "Claims an AWS CloudHSM cluster by submitting the cluster certificate issued by your issuing certificate authority (CA) and the CA's root certificate. Before you can claim a cluster, you must sign the cluster's certificate signing request (CSR) with your issuing CA. To get the cluster's CSR, use <a>DescribeClusters</a>.",
    successDescription: 'Success',
  })
  .input(InitializeClusterRequestSchema)
  .output(InitializeClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
