import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        serviceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        attributes: v.optional(AttributeContextSchema),
        flags: v.optional(
          v.pipe(v.string(), v.description('Optional. Contains a comma-separated list of flags.')),
        ),
        resources: v.optional(
          v.pipe(
            v.array(ResourceInfoSchema),
            v.description('Describes the resources and the policies applied to each resource.'),
          ),
        ),
        serviceConfigId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
            ),
          ),
        ),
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
      v.object({
        serviceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        operations: v.optional(
          v.pipe(
            v.array(AttributeContextSchema),
            v.description(
              'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
            ),
          ),
        ),
        serviceConfigId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
            ),
          ),
        ),
      }),
    )
    .output(ReportResponseSchema),
}
