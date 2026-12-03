import { os } from '@orpc/server'
import { GetFlowTemplateRequestSchema, GetFlowTemplateResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate',
    description:
      'Gets the latest version of the <code>DefinitionDocument</code> and <code>FlowTemplateSummary</code> for the specified workflow.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(GetFlowTemplateRequestSchema)
  .output(GetFlowTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
