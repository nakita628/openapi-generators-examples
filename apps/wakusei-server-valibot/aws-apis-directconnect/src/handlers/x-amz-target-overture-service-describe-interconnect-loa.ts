import { os } from '@orpc/server'
import {
  DescribeInterconnectLoaRequestSchema,
  DescribeInterconnectLoaResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDescribeInterconnectLoa = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeInterconnectLoa',
    description:
      '<p>Deprecated. Use <a>DescribeLoa</a> instead.</p> <p>Gets the LOA-CFA for the specified interconnect.</p> <p>The Letter of Authorization - Connecting Facility Assignment (LOA-CFA) is a document that is used when establishing your cross connect to Amazon Web Services at the colocation facility. For more information, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html">Requesting Cross Connects at Direct Connect Locations</a> in the <i>Direct Connect User Guide</i>.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DescribeInterconnectLoaRequestSchema)
  .output(DescribeInterconnectLoaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
