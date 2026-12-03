import { os } from '@orpc/server'
import { DescribeTagsRequestSchema, DescribeTagsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags',
    description:
      '<p>Retrieves a list of configuration items that have tags as specified by the key-value pairs, name and value, passed to the optional parameter <code>filters</code>.</p> <p>There are three valid tag filter names:</p> <ul> <li> <p>tagKey</p> </li> <li> <p>tagValue</p> </li> <li> <p>configurationId</p> </li> </ul> <p>Also, all configuration items associated with your user account that have tags can be listed if you call <code>DescribeTags</code> as is without passing any parameters.</p>',
    successDescription: 'Success',
  })
  .input(DescribeTagsRequestSchema)
  .output(DescribeTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
