import { os } from '@orpc/server'
import * as z from 'zod'
import { GatewayARNSchema, ListFileSystemAssociationsOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListFileSystemAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
    description:
      'Gets a list of <code>FileSystemAssociationSummary</code> objects. Each object contains a summary of a file system association. This operation is only supported for FSx File Gateways.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      GatewayARN: GatewayARNSchema.exactOptional(),
    }),
  )
  .output(ListFileSystemAssociationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
