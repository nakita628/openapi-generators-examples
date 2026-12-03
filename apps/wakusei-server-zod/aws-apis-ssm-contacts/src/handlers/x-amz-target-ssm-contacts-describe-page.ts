import { os } from '@orpc/server'
import { DescribePageRequestSchema, DescribePageResultSchema } from '../components'

export const postXAmzTargetSSMContactsDescribePage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.DescribePage',
    description: 'Lists details of the engagement to a contact channel.',
    successDescription: 'Success',
  })
  .input(DescribePageRequestSchema)
  .output(DescribePageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
