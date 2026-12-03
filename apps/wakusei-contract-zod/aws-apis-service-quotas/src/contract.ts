import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateServiceQuotaTemplateRequestSchema,
  AssociateServiceQuotaTemplateResponseSchema,
  AwsRegionSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema,
  DisassociateServiceQuotaTemplateRequestSchema,
  DisassociateServiceQuotaTemplateResponseSchema,
  GetAWSDefaultServiceQuotaRequestSchema,
  GetAWSDefaultServiceQuotaResponseSchema,
  GetAssociationForServiceQuotaTemplateRequestSchema,
  GetAssociationForServiceQuotaTemplateResponseSchema,
  GetRequestedServiceQuotaChangeRequestSchema,
  GetRequestedServiceQuotaChangeResponseSchema,
  GetServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  GetServiceQuotaIncreaseRequestFromTemplateResponseSchema,
  GetServiceQuotaRequestSchema,
  GetServiceQuotaResponseSchema,
  ListAWSDefaultServiceQuotasResponseSchema,
  ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema,
  ListRequestedServiceQuotaChangeHistoryResponseSchema,
  ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
  ListServiceQuotasResponseSchema,
  ListServicesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
  QuotaCodeSchema,
  RequestServiceQuotaIncreaseRequestSchema,
  RequestServiceQuotaIncreaseResponseSchema,
  RequestStatusSchema,
  ServiceCodeSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
      description:
        'Associates your quota request template with your organization. When a new account is created in your organization, the quota increase requests in the template are automatically applied to the account. You can add a quota increase request for any adjustable quota to your template.',
      successDescription: 'Success',
    })
    .input(AssociateServiceQuotaTemplateRequestSchema)
    .output(AssociateServiceQuotaTemplateResponseSchema),
  postXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
      description:
        'Deletes the quota increase request for the specified quota from your quota request template.',
      successDescription: 'Success',
    })
    .input(DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema)
    .output(DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema),
  postXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
      description:
        'Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new accounts in your organization. Disabling a quota request template does not apply its quota increase requests.',
      successDescription: 'Success',
    })
    .input(DisassociateServiceQuotaTemplateRequestSchema)
    .output(DisassociateServiceQuotaTemplateResponseSchema),
  postXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuota: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota',
      description:
        'Retrieves the default value for the specified quota. The default value does not reflect any quota increases.',
      successDescription: 'Success',
    })
    .input(GetAWSDefaultServiceQuotaRequestSchema)
    .output(GetAWSDefaultServiceQuotaResponseSchema),
  postXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
      description: 'Retrieves the status of the association for the quota request template.',
      successDescription: 'Success',
    })
    .input(GetAssociationForServiceQuotaTemplateRequestSchema)
    .output(GetAssociationForServiceQuotaTemplateResponseSchema),
  postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
      description: 'Retrieves information about the specified quota increase request.',
      successDescription: 'Success',
    })
    .input(GetRequestedServiceQuotaChangeRequestSchema)
    .output(GetRequestedServiceQuotaChangeResponseSchema),
  postXAmzTargetServiceQuotasV20190624GetServiceQuota: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
      description:
        'Retrieves the applied quota value for the specified quota. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.',
      successDescription: 'Success',
    })
    .input(GetServiceQuotaRequestSchema)
    .output(GetServiceQuotaResponseSchema),
  postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
      description:
        'Retrieves information about the specified quota increase request in your quota request template.',
      successDescription: 'Success',
    })
    .input(GetServiceQuotaIncreaseRequestFromTemplateRequestSchema)
    .output(GetServiceQuotaIncreaseRequestFromTemplateResponseSchema),
  postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
      description:
        'Lists the default values for the quotas for the specified AWS service. A default value does not reflect any quota increases.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z.intersection(
          ServiceCodeSchema,
          z.any().meta({ description: 'The service identifier.' }),
        ),
      }),
    )
    .output(ListAWSDefaultServiceQuotasResponseSchema),
  postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
      description: 'Retrieves the quota increase requests for the specified service.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z
          .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
          .exactOptional(),
        Status: z
          .intersection(
            RequestStatusSchema,
            z.any().meta({ description: 'The status of the quota increase request.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRequestedServiceQuotaChangeHistoryResponseSchema),
  postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuota: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
      description: 'Retrieves the quota increase requests for the specified quota.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z.intersection(
          ServiceCodeSchema,
          z.any().meta({ description: 'The service identifier.' }),
        ),
        QuotaCode: z.intersection(
          QuotaCodeSchema,
          z.any().meta({ description: 'The quota identifier.' }),
        ),
        Status: z
          .intersection(
            RequestStatusSchema,
            z.any().meta({ description: 'The status value of the quota increase request.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema),
  postXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
      description: 'Lists the quota increase requests in the specified quota request template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z
          .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
          .exactOptional(),
        AwsRegion: z
          .intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' }))
          .exactOptional(),
      }),
    )
    .output(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema),
  postXAmzTargetServiceQuotasV20190624ListServiceQuotas: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
      description:
        'Lists the applied quota values for the specified AWS service. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z.intersection(
          ServiceCodeSchema,
          z.any().meta({ description: 'The service identifier.' }),
        ),
      }),
    )
    .output(ListServiceQuotasResponseSchema),
  postXAmzTargetServiceQuotasV20190624ListServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServices',
      description: 'Lists the names and codes for the services integrated with Service Quotas.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListServicesResponseSchema),
  postXAmzTargetServiceQuotasV20190624ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource',
      description: 'Returns a list of the tags assigned to the specified applied quota.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
      description: 'Adds a quota increase request to your quota request template.',
      successDescription: 'Success',
    })
    .input(PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema)
    .output(PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema),
  postXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncrease: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
      description: 'Submits a quota increase request for the specified quota.',
      successDescription: 'Success',
    })
    .input(RequestServiceQuotaIncreaseRequestSchema)
    .output(RequestServiceQuotaIncreaseResponseSchema),
  postXAmzTargetServiceQuotasV20190624TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.TagResource',
      description:
        'Adds tags to the specified applied quota. You can include one or more tags to add to the quota.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetServiceQuotasV20190624UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ServiceQuotasV20190624.UntagResource',
      description:
        'Removes tags from the specified applied quota. You can specify one or more tags to remove.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
}
