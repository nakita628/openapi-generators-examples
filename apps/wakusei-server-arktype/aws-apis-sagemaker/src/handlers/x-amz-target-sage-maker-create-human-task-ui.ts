import { os } from '@orpc/server'
import { CreateHumanTaskUiRequestSchema, CreateHumanTaskUiResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateHumanTaskUi = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateHumanTaskUi',
    description:
      'Defines the settings you will use for the human review workflow user interface. Reviewers will see a three-panel interface with an instruction area, the item to review, and an input area.',
    successDescription: 'Success',
  })
  .input(CreateHumanTaskUiRequestSchema)
  .output(CreateHumanTaskUiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
