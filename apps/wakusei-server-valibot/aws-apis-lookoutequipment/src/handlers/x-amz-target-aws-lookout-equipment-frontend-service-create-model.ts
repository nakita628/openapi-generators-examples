import { os } from '@orpc/server'
import { CreateModelRequestSchema, CreateModelResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel',
    description:
      "<p>Creates an ML model for data inference. </p> <p>A machine-learning (ML) model is a mathematical model that finds patterns in your data. In Amazon Lookout for Equipment, the model learns the patterns of normal behavior and detects abnormal behavior that could be potential equipment failure (or maintenance events). The models are made by analyzing normal data and abnormalities in machine behavior that have already occurred.</p> <p>Your model is trained using a portion of the data from your dataset and uses that data to learn patterns of normal behavior and abnormal patterns that lead to equipment failure. Another portion of the data is used to evaluate the model's accuracy. </p>",
    successDescription: 'Success',
  })
  .input(CreateModelRequestSchema)
  .output(CreateModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
