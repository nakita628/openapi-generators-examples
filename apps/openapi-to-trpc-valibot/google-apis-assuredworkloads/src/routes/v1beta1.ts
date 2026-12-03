import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ViolationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        etag: v.optional(v.string()),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        billingAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
            ),
          ),
        ),
        cjisSettings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
            v.description('Input only. Immutable. Settings specific to resources needed for CJIS.'),
          ),
        ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
            v.description('Output only. Count of active Violations in the Workload.'),
            v.metadata({ readOnly: true }),
          ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
            v.description('Optional. Represents the Ekm Provisioning State of the given workload.'),
          ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
            v.description(
              'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
            ),
          ),
        ),
        fedrampModerateSettings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
            v.description(
              'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
            ),
          ),
        ),
        il4Settings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
            v.description('Input only. Immutable. Settings specific to resources needed for IL4.'),
          ),
        ),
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
        kmsSettings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
            v.description(
              'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
            ),
          ),
        ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
            v.description(
              'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
            ),
            v.metadata({ readOnly: true }),
          ),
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
    .output(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameAcknowledge: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
    .output(GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRestrictAllowedResources: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
    .output(GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentViolations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        'interval.endTime': v.optional(v.string()),
        'interval.startTime': v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentWorkloads: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentWorkloads: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        externalId: v.optional(v.string()),
        billingAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
            ),
          ),
        ),
        cjisSettings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
            v.description('Input only. Immutable. Settings specific to resources needed for CJIS.'),
          ),
        ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
            v.description('Output only. Count of active Violations in the Workload.'),
            v.metadata({ readOnly: true }),
          ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
            v.description('Optional. Represents the Ekm Provisioning State of the given workload.'),
          ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
            v.description(
              'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
            ),
          ),
        ),
        fedrampModerateSettings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
            v.description(
              'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
            ),
          ),
        ),
        il4Settings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
            v.description('Input only. Immutable. Settings specific to resources needed for IL4.'),
          ),
        ),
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
        kmsSettings: v.optional(
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
            v.description(
              'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
            ),
          ),
        ),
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
          v.pipe(
            GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
            v.description(
              'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
            ),
            v.metadata({ readOnly: true }),
          ),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectTargetAnalyzeWorkloadMove: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        project: v.string(),
        target: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1SourceTargetAnalyzeWorkloadMove: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.string(),
        target: v.string(),
        project: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
