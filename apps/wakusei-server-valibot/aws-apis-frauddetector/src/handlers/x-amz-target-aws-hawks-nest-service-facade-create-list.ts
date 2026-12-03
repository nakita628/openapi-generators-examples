import { os } from '@orpc/server'
import { CreateListRequestSchema, CreateListResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateList',
    description:
      '<p> Creates a list. </p> <p>List is a set of input data for a variable in your event dataset. You use the input data in a rule that\'s associated with your detector. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/lists.html">Lists</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateListRequestSchema)
  .output(CreateListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
