import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCertificatesResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListCertificates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListCertificates',
    description:
      'Returns a list of the current certificates that have been imported into Transfer Family. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for the <code>NextToken</code> parameter, you can supply that value to continue listing certificates from where you left off.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
