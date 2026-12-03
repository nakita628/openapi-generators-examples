import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTapePoolsOutputSchema, PoolARNsSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListTapePools = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListTapePools',
    description:
      "<p>Lists custom tape pools. You specify custom tape pools to list by specifying one or more custom tape pool Amazon Resource Names (ARNs). If you don't specify a custom tape pool ARN, the operation lists all custom tape pools.</p> <p>This operation supports pagination. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tape pools in the response. If the number of tape pools returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tape pools.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      PoolARNs: z
        .intersection(
          PoolARNsSchema,
          z
            .any()
            .meta({
              description:
                "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTapePoolsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
