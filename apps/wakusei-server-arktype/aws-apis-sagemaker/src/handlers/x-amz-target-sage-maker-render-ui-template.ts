import { os } from '@orpc/server'
import { RenderUiTemplateRequestSchema, RenderUiTemplateResponseSchema } from '../components'

export const postXAmzTargetSageMakerRenderUiTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.RenderUiTemplate',
    description: "Renders the UI template so that you can preview the worker's experience. ",
    successDescription: 'Success',
  })
  .input(RenderUiTemplateRequestSchema)
  .output(RenderUiTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
