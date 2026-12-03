import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1ViolationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          etag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          billingAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
            }),
          ),
          cjisSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.annotate({
              description: 'Input only. Immutable. Settings specific to resources needed for CJIS.',
            }),
          ),
          complianceRegime: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'Required. Immutable. Compliance Regime associated with this workload.',
            }),
          ),
          complianceStatus: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.annotate({
              description: 'Output only. Count of active Violations in the Workload.',
              readOnly: true,
            }),
          ),
          compliantButDisallowedServices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Immutable. The Workload creation timestamp.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
            }),
          ),
          ekmProvisioningResponse: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.annotate({
              description: 'Optional. Represents the Ekm Provisioning State of the given workload.',
            }),
          ),
          enableSovereignControls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
            }),
          ),
          fedrampHighSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.annotate({
              description:
                'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
            }),
          ),
          fedrampModerateSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.annotate({
              description:
                'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
            }),
          ),
          il4Settings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.annotate({
              description: 'Input only. Immutable. Settings specific to resources needed for IL4.',
            }),
          ),
          kajEnrollmentState: Schema.optionalKey(
            Schema.Literals([
              'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
              'KAJ_ENROLLMENT_STATE_PENDING',
              'KAJ_ENROLLMENT_STATE_COMPLETE',
            ]).annotate({
              description:
                'Output only. Represents the KAJ enrollment state of the given workload.',
              readOnly: true,
            }),
          ),
          kmsSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.annotate({
              description:
                'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Optional. Labels applied to the workload.',
            }),
          ),
          partner: Schema.optionalKey(
            Schema.Literals([
              'PARTNER_UNSPECIFIED',
              'LOCAL_CONTROLS_BY_S3NS',
              'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
              'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
              'SOVEREIGN_CONTROLS_BY_PSN',
            ]).annotate({ description: 'Optional. Partner regime associated with this workload.' }),
          ),
          provisionedResourcesParent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
            }),
          ),
          resourceSettings: Schema.optionalKey(
            Schema.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema).annotate(
              {
                description:
                  'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
              },
            ),
          ),
          resources: Schema.optionalKey(
            Schema.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema).annotate({
              description:
                'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
              readOnly: true,
            }),
          ),
          saaEnrollmentResponse: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.annotate({
              description:
                'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
              readOnly: true,
            }),
          ),
          violationNotificationsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Business justification explaining the need for violation acknowledgement',
            }),
          ),
          nonCompliantOrgPolicy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRestrictAllowedResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          restrictionType: Schema.optionalKey(
            Schema.Literals([
              'RESTRICTION_TYPE_UNSPECIFIED',
              'ALLOW_ALL_GCP_RESOURCES',
              'ALLOW_COMPLIANT_RESOURCES',
              'APPEND_COMPLIANT_RESOURCES',
            ]).annotate({
              description:
                'Required. The type of restriction for using gcp products in the Workload environment.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentViolations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          'interval.endTime': Schema.optionalKey(Schema.String),
          'interval.startTime': Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentWorkloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentWorkloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          externalId: Schema.optionalKey(Schema.String),
          billingAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
            }),
          ),
          cjisSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.annotate({
              description: 'Input only. Immutable. Settings specific to resources needed for CJIS.',
            }),
          ),
          complianceRegime: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'Required. Immutable. Compliance Regime associated with this workload.',
            }),
          ),
          complianceStatus: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.annotate({
              description: 'Output only. Count of active Violations in the Workload.',
              readOnly: true,
            }),
          ),
          compliantButDisallowedServices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Immutable. The Workload creation timestamp.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
            }),
          ),
          ekmProvisioningResponse: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.annotate({
              description: 'Optional. Represents the Ekm Provisioning State of the given workload.',
            }),
          ),
          enableSovereignControls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
            }),
          ),
          fedrampHighSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.annotate({
              description:
                'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
            }),
          ),
          fedrampModerateSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.annotate({
              description:
                'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
            }),
          ),
          il4Settings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.annotate({
              description: 'Input only. Immutable. Settings specific to resources needed for IL4.',
            }),
          ),
          kajEnrollmentState: Schema.optionalKey(
            Schema.Literals([
              'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
              'KAJ_ENROLLMENT_STATE_PENDING',
              'KAJ_ENROLLMENT_STATE_COMPLETE',
            ]).annotate({
              description:
                'Output only. Represents the KAJ enrollment state of the given workload.',
              readOnly: true,
            }),
          ),
          kmsSettings: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.annotate({
              description:
                'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Optional. Labels applied to the workload.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
            }),
          ),
          partner: Schema.optionalKey(
            Schema.Literals([
              'PARTNER_UNSPECIFIED',
              'LOCAL_CONTROLS_BY_S3NS',
              'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
              'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
              'SOVEREIGN_CONTROLS_BY_PSN',
            ]).annotate({ description: 'Optional. Partner regime associated with this workload.' }),
          ),
          provisionedResourcesParent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
            }),
          ),
          resourceSettings: Schema.optionalKey(
            Schema.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema).annotate(
              {
                description:
                  'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
              },
            ),
          ),
          resources: Schema.optionalKey(
            Schema.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema).annotate({
              description:
                'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
              readOnly: true,
            }),
          ),
          saaEnrollmentResponse: Schema.optionalKey(
            GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.annotate({
              description:
                'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
              readOnly: true,
            }),
          ),
          violationNotificationsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectTargetAnalyzeWorkloadMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          target: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1SourceTargetAnalyzeWorkloadMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          source: Schema.String,
          target: Schema.String,
          project: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
