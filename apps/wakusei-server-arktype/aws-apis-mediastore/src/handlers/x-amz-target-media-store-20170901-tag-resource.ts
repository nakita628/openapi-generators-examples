import { os } from '@orpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.TagResource',
    description:
      'Adds tags to the specified AWS Elemental MediaStore container. Tags are key:value pairs that you can associate with AWS resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
