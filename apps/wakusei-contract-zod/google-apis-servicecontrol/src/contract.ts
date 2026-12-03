import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AttributeContextSchema,
  CheckResponseSchema,
  ReportResponseSchema,
  ResourceInfoSchema,
} from './components'

export const contract = {
  postV2ServicesServiceNameCheck: oc
    .route({
      method: 'POST',
      path: '/v2/services/{serviceName}:check',
      tags: ['services'],
      description:
        'Private Preview. This feature is only available for approved services. This method provides admission control for services that are integrated with [Service Infrastructure](https://cloud.google.com/service-infrastructure). It checks whether an operation should be allowed based on the service configuration and relevant policies. It must be called before the operation is executed. For more information, see [Admission Control](https://cloud.google.com/service-infrastructure/docs/admission-control). NOTE: The admission control has an expected policy propagation delay of 60s. The caller **must** not depend on the most recent policy changes. NOTE: The admission control has a hard limit of 1 referenced resources per call. If an operation refers to more than 1 resources, the caller must call the Check method multiple times. This method requires the `servicemanagement.services.check` permission on the specified service. For more information, see [Service Control API Access Control](https://cloud.google.com/service-infrastructure/docs/service-control/access-control).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        serviceName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        attributes: AttributeContextSchema.exactOptional(),
        flags: z
          .string()
          .meta({ description: 'Optional. Contains a comma-separated list of flags.' })
          .exactOptional(),
        resources: z
          .array(ResourceInfoSchema)
          .meta({
            description: 'Describes the resources and the policies applied to each resource.',
          })
          .exactOptional(),
        serviceConfigId: z
          .string()
          .meta({
            description:
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
          })
          .exactOptional(),
      }),
    )
    .output(CheckResponseSchema),
  postV2ServicesServiceNameReport: oc
    .route({
      method: 'POST',
      path: '/v2/services/{serviceName}:report',
      tags: ['services'],
      description:
        'Private Preview. This feature is only available for approved services. This method provides telemetry reporting for services that are integrated with [Service Infrastructure](https://cloud.google.com/service-infrastructure). It reports a list of operations that have occurred on a service. It must be called after the operations have been executed. For more information, see [Telemetry Reporting](https://cloud.google.com/service-infrastructure/docs/telemetry-reporting). NOTE: The telemetry reporting has a hard limit of 1000 operations and 1MB per Report call. It is recommended to have no more than 100 operations per call. This method requires the `servicemanagement.services.report` permission on the specified service. For more information, see [Service Control API Access Control](https://cloud.google.com/service-infrastructure/docs/service-control/access-control).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        serviceName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        operations: z
          .array(AttributeContextSchema)
          .meta({
            description:
              'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
          })
          .exactOptional(),
        serviceConfigId: z
          .string()
          .meta({
            description:
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
          })
          .exactOptional(),
      }),
    )
    .output(ReportResponseSchema),
}
