import { os } from '@orpc/server'
import { PutConformancePackRequestSchema, PutConformancePackResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServicePutConformancePack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.PutConformancePack',
    description:
      '<p>Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/configlimits.html"> <b>Service Limits</b> </a> in the Config Developer Guide.</p> <p>This API creates a service-linked role <code>AWSServiceRoleForConfigConforms</code> in your account. The service-linked role is created only when the role does not exist in your account. </p> <note> <p>You must specify only one of the follow parameters: <code>TemplateS3Uri</code>, <code>TemplateBody</code> or <code>TemplateSSMDocumentDetails</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutConformancePackRequestSchema)
  .output(PutConformancePackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
