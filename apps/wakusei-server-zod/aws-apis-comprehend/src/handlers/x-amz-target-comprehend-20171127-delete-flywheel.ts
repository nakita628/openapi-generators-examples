import { os } from '@orpc/server'
import { DeleteFlywheelRequestSchema, DeleteFlywheelResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DeleteFlywheel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DeleteFlywheel',
    description:
      '<p>Deletes a flywheel. When you delete the flywheel, Amazon Comprehend does not delete the data lake or the model associated with the flywheel.</p> <p>For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteFlywheelRequestSchema)
  .output(DeleteFlywheelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
