import { os } from '@orpc/server'
import {
  DisassociateServiceQuotaTemplateRequestSchema,
  DisassociateServiceQuotaTemplateResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    description:
      'Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new accounts in your organization. Disabling a quota request template does not apply its quota increase requests.',
    successDescription: 'Success',
  })
  .input(DisassociateServiceQuotaTemplateRequestSchema)
  .output(DisassociateServiceQuotaTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
