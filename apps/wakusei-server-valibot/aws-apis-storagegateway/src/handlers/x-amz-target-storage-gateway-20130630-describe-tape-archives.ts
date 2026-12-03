import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeTapeArchivesOutputSchema, TapeARNsSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeTapeArchives = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives',
    description:
      '<p>Returns a description of specified virtual tapes in the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.</p> <p>If a specific <code>TapeARN</code> is not specified, Storage Gateway returns a description of all virtual tapes found in the VTS associated with your account.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      Marker: v.optional(v.string()),
      TapeARNs: v.optional(
        v.intersect([
          TapeARNsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeTapeArchivesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
