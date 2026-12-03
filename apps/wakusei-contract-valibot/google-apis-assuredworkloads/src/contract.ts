import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        name: v.string(),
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
      v.object({
        name: v.string(),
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
        etag: v.optional(v.string()),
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
      v.object({
        name: v.string(),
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
        updateMask: v.optional(v.string()),
        billingAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
            ),
          ),
        ),
        cjisSettings: v.optional(GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema),
        complianceRegime: v.optional(
          v.pipe(
            v.picklist([
              'COMPLIANCE_REGIME_UNSPECIFIED',
              'IL4',
              'CJIS',
              'FEDRAMP_HIGH',
              'FEDRAMP_MODERATE',
              'US_REGIONAL_ACCESS',
              'HIPAA',
              'HITRUST',
              'EU_REGIONS_AND_SUPPORT',
              'CA_REGIONS_AND_SUPPORT',
              'ITAR',
              'AU_REGIONS_AND_US_SUPPORT',
              'ASSURED_WORKLOADS_FOR_PARTNERS',
              'ISR_REGIONS',
              'ISR_REGIONS_AND_SUPPORT',
              'CA_PROTECTED_B',
            ]),
            v.description('Required. Immutable. Compliance Regime associated with this workload.'),
          ),
        ),
        complianceStatus: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
        ),
        compliantButDisallowedServices: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Immutable. The Workload creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
            ),
          ),
        ),
        ekmProvisioningResponse: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
        ),
        enableSovereignControls: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
            ),
          ),
        ),
        fedrampHighSettings: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
        ),
        fedrampModerateSettings: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
        ),
        il4Settings: v.optional(GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema),
        kajEnrollmentState: v.optional(
          v.pipe(
            v.picklist([
              'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
              'KAJ_ENROLLMENT_STATE_PENDING',
              'KAJ_ENROLLMENT_STATE_COMPLETE',
            ]),
            v.description(
              'Output only. Represents the KAJ enrollment state of the given workload.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        kmsSettings: v.optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. Labels applied to the workload.'),
          ),
        ),
        partner: v.optional(
          v.pipe(
            v.picklist([
              'PARTNER_UNSPECIFIED',
              'LOCAL_CONTROLS_BY_S3NS',
              'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
              'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
              'SOVEREIGN_CONTROLS_BY_PSN',
            ]),
            v.description('Optional. Partner regime associated with this workload.'),
          ),
        ),
        provisionedResourcesParent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
            ),
          ),
        ),
        resourceSettings: v.optional(
          v.pipe(
            v.array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema),
            v.description(
              'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
            ),
          ),
        ),
        resources: v.optional(
          v.pipe(
            v.array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema),
            v.description(
              'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        saaEnrollmentResponse: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
        ),
        violationNotificationsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
            ),
          ),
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
      v.object({
        name: v.string(),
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
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        name: v.string(),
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
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Business justification explaining the need for violation acknowledgement',
            ),
          ),
        ),
        nonCompliantOrgPolicy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
            ),
          ),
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
      v.object({
        name: v.string(),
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
        restrictionType: v.optional(
          v.pipe(
            v.picklist([
              'RESTRICTION_TYPE_UNSPECIFIED',
              'ALLOW_ALL_GCP_RESOURCES',
              'ALLOW_COMPLIANT_RESOURCES',
              'APPEND_COMPLIANT_RESOURCES',
            ]),
            v.description(
              'Required. The type of restriction for using gcp products in the Workload environment.',
            ),
          ),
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
      v.object({
        parent: v.string(),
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
        filter: v.optional(v.string()),
        'interval.endTime': v.optional(v.string()),
        'interval.startTime': v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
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
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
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
        externalId: v.optional(v.string()),
        billingAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
            ),
          ),
        ),
        cjisSettings: v.optional(GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema),
        complianceRegime: v.optional(
          v.pipe(
            v.picklist([
              'COMPLIANCE_REGIME_UNSPECIFIED',
              'IL4',
              'CJIS',
              'FEDRAMP_HIGH',
              'FEDRAMP_MODERATE',
              'US_REGIONAL_ACCESS',
              'HIPAA',
              'HITRUST',
              'EU_REGIONS_AND_SUPPORT',
              'CA_REGIONS_AND_SUPPORT',
              'ITAR',
              'AU_REGIONS_AND_US_SUPPORT',
              'ASSURED_WORKLOADS_FOR_PARTNERS',
              'ISR_REGIONS',
              'ISR_REGIONS_AND_SUPPORT',
              'CA_PROTECTED_B',
            ]),
            v.description('Required. Immutable. Compliance Regime associated with this workload.'),
          ),
        ),
        complianceStatus: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
        ),
        compliantButDisallowedServices: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Immutable. The Workload creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
            ),
          ),
        ),
        ekmProvisioningResponse: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
        ),
        enableSovereignControls: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
            ),
          ),
        ),
        fedrampHighSettings: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
        ),
        fedrampModerateSettings: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
        ),
        il4Settings: v.optional(GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema),
        kajEnrollmentState: v.optional(
          v.pipe(
            v.picklist([
              'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
              'KAJ_ENROLLMENT_STATE_PENDING',
              'KAJ_ENROLLMENT_STATE_COMPLETE',
            ]),
            v.description(
              'Output only. Represents the KAJ enrollment state of the given workload.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        kmsSettings: v.optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. Labels applied to the workload.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
            ),
          ),
        ),
        partner: v.optional(
          v.pipe(
            v.picklist([
              'PARTNER_UNSPECIFIED',
              'LOCAL_CONTROLS_BY_S3NS',
              'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
              'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
              'SOVEREIGN_CONTROLS_BY_PSN',
            ]),
            v.description('Optional. Partner regime associated with this workload.'),
          ),
        ),
        provisionedResourcesParent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
            ),
          ),
        ),
        resourceSettings: v.optional(
          v.pipe(
            v.array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema),
            v.description(
              'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
            ),
          ),
        ),
        resources: v.optional(
          v.pipe(
            v.array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema),
            v.description(
              'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        saaEnrollmentResponse: v.optional(
          GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
        ),
        violationNotificationsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
            ),
          ),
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
      v.object({
        project: v.string(),
        target: v.string(),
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
        source: v.optional(v.string()),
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
      v.object({
        source: v.string(),
        target: v.string(),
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
        project: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema),
}
