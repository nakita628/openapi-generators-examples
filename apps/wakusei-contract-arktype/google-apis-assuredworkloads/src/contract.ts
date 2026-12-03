import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['organizations'],
      description: 'Retrieves Assured Workload Violation based on ID.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ViolationSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['organizations'],
      description:
        "Deletes the workload. Make sure that workload's direct children are already in a deleted state, otherwise the request will fail with a FAILED_PRECONDITION error. In addition to assuredworkloads.workload.delete permission, the user should also have orgpolicy.policy.set permission on the deleted folder to remove Assured Workloads OrgPolicies.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'etag?': type('string'),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['organizations'],
      description:
        "Updates an existing workload. Currently allows updating of workload display_name and labels. For force updates don't set etag field in the Workload. Only one update operation per workload can be in progress.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'updateMask?': type('string'),
        'billingAccount?': type('string').describe(
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
        ),
        'cjisSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
        'complianceRegime?': type(
          "'COMPLIANCE_REGIME_UNSPECIFIED' | 'IL4' | 'CJIS' | 'FEDRAMP_HIGH' | 'FEDRAMP_MODERATE' | 'US_REGIONAL_ACCESS' | 'HIPAA' | 'HITRUST' | 'EU_REGIONS_AND_SUPPORT' | 'CA_REGIONS_AND_SUPPORT' | 'ITAR' | 'AU_REGIONS_AND_US_SUPPORT' | 'ASSURED_WORKLOADS_FOR_PARTNERS' | 'ISR_REGIONS' | 'ISR_REGIONS_AND_SUPPORT' | 'CA_PROTECTED_B'",
        ).describe('Required. Immutable. Compliance Regime associated with this workload.'),
        'complianceStatus?': GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
        'compliantButDisallowedServices?': type('string[]').describe(
          'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
        ),
        'createTime?': type('string').describe(
          'Output only. Immutable. The Workload creation timestamp.',
        ),
        'displayName?': type('string').describe(
          'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
        ),
        'ekmProvisioningResponse?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
        'enableSovereignControls?': type('boolean').describe(
          'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
        ),
        'etag?': type('string').describe(
          'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
        ),
        'fedrampHighSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
        'fedrampModerateSettings?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
        'il4Settings?': GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
        'kajEnrollmentState?': type(
          "'KAJ_ENROLLMENT_STATE_UNSPECIFIED' | 'KAJ_ENROLLMENT_STATE_PENDING' | 'KAJ_ENROLLMENT_STATE_COMPLETE'",
        ).describe('Output only. Represents the KAJ enrollment state of the given workload.'),
        'kmsSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Labels applied to the workload.',
        ),
        'partner?': type(
          "'PARTNER_UNSPECIFIED' | 'LOCAL_CONTROLS_BY_S3NS' | 'SOVEREIGN_CONTROLS_BY_T_SYSTEMS' | 'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT' | 'SOVEREIGN_CONTROLS_BY_PSN'",
        ).describe('Optional. Partner regime associated with this workload.'),
        'provisionedResourcesParent?': type('string').describe(
          'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
        ),
        'resourceSettings?': type(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema)
          .array()
          .describe(
            'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
          ),
        'resources?': type(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema)
          .array()
          .describe(
            'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
          ),
        'saaEnrollmentResponse?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
        'violationNotificationsEnabled?': type('boolean').describe(
          'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
        ),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema),
  getV1beta1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/operations',
      tags: ['organizations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'filter?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema),
  postV1beta1NameAcknowledge: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:acknowledge',
      tags: ['organizations'],
      description:
        'Acknowledges an existing violation. By acknowledging a violation, users acknowledge the existence of a compliance violation in their workload and decide to ignore it due to a valid business justification. Acknowledgement is a permanent operation and it cannot be reverted.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'comment?': type('string').describe(
          'Required. Business justification explaining the need for violation acknowledgement',
        ),
        'nonCompliantOrgPolicy?': type('string').describe(
          'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
        ),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema),
  postV1beta1NameRestrictAllowedResources: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:restrictAllowedResources',
      tags: ['organizations'],
      description:
        'Restrict the list of resources allowed in the Workload environment. The current list of allowed products can be found at https://cloud.google.com/assured-workloads/docs/supported-products In addition to assuredworkloads.workload.update permission, the user should also have orgpolicy.policy.set permission on the folder resource to use this functionality.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'restrictionType?': type(
          "'RESTRICTION_TYPE_UNSPECIFIED' | 'ALLOW_ALL_GCP_RESOURCES' | 'ALLOW_COMPLIANT_RESOURCES' | 'APPEND_COMPLIANT_RESOURCES'",
        ).describe(
          'Required. The type of restriction for using gcp products in the Workload environment.',
        ),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema),
  getV1beta1ParentViolations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/violations',
      tags: ['organizations'],
      description:
        "Lists the Violations in the AssuredWorkload Environment. Callers may also choose to read across multiple Workloads as per [AIP-159](https://google.aip.dev/159) by using '-' (the hyphen or dash character) as a wildcard character instead of workload-id in the parent. Format `organizations/{org_id}/locations/{location}/workloads/-`",
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'filter?': type('string'),
        'interval.endTime?': type('string'),
        'interval.startTime?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema),
  getV1beta1ParentWorkloads: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/workloads',
      tags: ['organizations'],
      description: 'Lists Assured Workloads under a CRM Node.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'filter?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema),
  postV1beta1ParentWorkloads: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/workloads',
      tags: ['organizations'],
      description: 'Creates Assured Workload.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'externalId?': type('string'),
        'billingAccount?': type('string').describe(
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
        ),
        'cjisSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
        'complianceRegime?': type(
          "'COMPLIANCE_REGIME_UNSPECIFIED' | 'IL4' | 'CJIS' | 'FEDRAMP_HIGH' | 'FEDRAMP_MODERATE' | 'US_REGIONAL_ACCESS' | 'HIPAA' | 'HITRUST' | 'EU_REGIONS_AND_SUPPORT' | 'CA_REGIONS_AND_SUPPORT' | 'ITAR' | 'AU_REGIONS_AND_US_SUPPORT' | 'ASSURED_WORKLOADS_FOR_PARTNERS' | 'ISR_REGIONS' | 'ISR_REGIONS_AND_SUPPORT' | 'CA_PROTECTED_B'",
        ).describe('Required. Immutable. Compliance Regime associated with this workload.'),
        'complianceStatus?': GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
        'compliantButDisallowedServices?': type('string[]').describe(
          'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
        ),
        'createTime?': type('string').describe(
          'Output only. Immutable. The Workload creation timestamp.',
        ),
        'displayName?': type('string').describe(
          'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
        ),
        'ekmProvisioningResponse?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
        'enableSovereignControls?': type('boolean').describe(
          'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
        ),
        'etag?': type('string').describe(
          'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
        ),
        'fedrampHighSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
        'fedrampModerateSettings?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
        'il4Settings?': GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
        'kajEnrollmentState?': type(
          "'KAJ_ENROLLMENT_STATE_UNSPECIFIED' | 'KAJ_ENROLLMENT_STATE_PENDING' | 'KAJ_ENROLLMENT_STATE_COMPLETE'",
        ).describe('Output only. Represents the KAJ enrollment state of the given workload.'),
        'kmsSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Labels applied to the workload.',
        ),
        'name?': type('string').describe(
          'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
        ),
        'partner?': type(
          "'PARTNER_UNSPECIFIED' | 'LOCAL_CONTROLS_BY_S3NS' | 'SOVEREIGN_CONTROLS_BY_T_SYSTEMS' | 'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT' | 'SOVEREIGN_CONTROLS_BY_PSN'",
        ).describe('Optional. Partner regime associated with this workload.'),
        'provisionedResourcesParent?': type('string').describe(
          'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
        ),
        'resourceSettings?': type(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema)
          .array()
          .describe(
            'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
          ),
        'resources?': type(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema)
          .array()
          .describe(
            'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
          ),
        'saaEnrollmentResponse?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
        'violationNotificationsEnabled?': type('boolean').describe(
          'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1beta1ProjectTargetAnalyzeWorkloadMove: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{project}/{target}:analyzeWorkloadMove',
      tags: ['projects'],
      description:
        'Analyzes a hypothetical move of a source project or project-based workload to a target (destination) folder-based workload.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        project: type('string'),
        target: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema),
  getV1beta1SourceTargetAnalyzeWorkloadMove: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{source}/{target}:analyzeWorkloadMove',
      tags: ['organizations'],
      description:
        'Analyzes a hypothetical move of a source project or project-based workload to a target (destination) folder-based workload.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        source: type('string'),
        target: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'project?': type('string'),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema),
}
