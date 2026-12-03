import { os } from '@orpc/server'
import { CreateServiceTemplateInputSchema, CreateServiceTemplateOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720CreateServiceTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplate',
    description:
      'Create a service template. The administrator creates a service template to define standardized infrastructure and an optional CI/CD service pipeline. Developers, in turn, select the service template from Proton. If the selected service template includes a service pipeline definition, they provide a link to their source code repository. Proton then deploys and manages the infrastructure defined by the selected service template. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Proton templates</a> in the <i>Proton User Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateServiceTemplateInputSchema)
  .output(CreateServiceTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
