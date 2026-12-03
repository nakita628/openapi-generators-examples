import { os } from '@orpc/server'
import {
  GetAssociationForServiceQuotaTemplateRequestSchema,
  GetAssociationForServiceQuotaTemplateResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    description: 'Retrieves the status of the association for the quota request template.',
    successDescription: 'Success',
  })
  .input(GetAssociationForServiceQuotaTemplateRequestSchema)
  .output(GetAssociationForServiceQuotaTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
