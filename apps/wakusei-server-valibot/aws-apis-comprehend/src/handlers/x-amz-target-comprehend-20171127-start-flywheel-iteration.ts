import { os } from '@orpc/server'
import {
  StartFlywheelIterationRequestSchema,
  StartFlywheelIterationResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartFlywheelIteration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartFlywheelIteration',
    description:
      'Start the flywheel iteration.This operation uses any new datasets to train a new model version. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(StartFlywheelIterationRequestSchema)
  .output(StartFlywheelIterationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
