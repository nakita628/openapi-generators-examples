import { os } from '@orpc/server'
import {
  AssociateServiceQuotaTemplateRequestSchema,
  AssociateServiceQuotaTemplateResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
    description:
      'Associates your quota request template with your organization. When a new account is created in your organization, the quota increase requests in the template are automatically applied to the account. You can add a quota increase request for any adjustable quota to your template.',
    successDescription: 'Success',
  })
  .input(AssociateServiceQuotaTemplateRequestSchema)
  .output(AssociateServiceQuotaTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
