import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListGatewaysOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListGateways = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListGateways',
    description:
      '<p>Lists gateways owned by an Amazon Web Services account in an Amazon Web Services Region specified in the request. The returned list is ordered by gateway Amazon Resource Name (ARN).</p> <p>By default, the operation returns a maximum of 100 gateways. This operation supports pagination that allows you to optionally reduce the number of gateways returned in a response.</p> <p>If you have more gateways than are returned in a response (that is, the response returns only a truncated list of your gateways), the response contains a marker that you can specify in your next request to fetch the next page of gateways.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Limit: v.optional(v.string()), Marker: v.optional(v.string()) }))
  .output(ListGatewaysOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
