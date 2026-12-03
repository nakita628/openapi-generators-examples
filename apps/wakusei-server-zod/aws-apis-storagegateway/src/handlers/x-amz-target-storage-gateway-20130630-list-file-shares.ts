import { os } from '@orpc/server'
import * as z from 'zod'
import { GatewayARNSchema, ListFileSharesOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListFileShares = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListFileShares',
    description:
      'Gets a list of the file shares for a specific S3 File Gateway, or the list of file shares that belong to the calling user account. This operation is only supported for S3 File Gateways.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      GatewayARN: z
        .intersection(
          GatewayARNSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFileSharesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
