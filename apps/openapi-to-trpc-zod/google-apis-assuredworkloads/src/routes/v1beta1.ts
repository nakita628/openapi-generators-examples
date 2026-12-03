import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ViolationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        etag: z.string().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        billingAccount: z
          .string()
          .meta({
            description:
              'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
          })
          .exactOptional(),
        cjisSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.meta({
          description: 'Input only. Immutable. Settings specific to resources needed for CJIS.',
        }).exactOptional(),
        complianceRegime: z
          .enum([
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
          ])
          .meta({
            description: 'Required. Immutable. Compliance Regime associated with this workload.',
          })
          .exactOptional(),
        complianceStatus: GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.meta({
          description: 'Output only. Count of active Violations in the Workload.',
          readOnly: true,
        }).exactOptional(),
        compliantButDisallowedServices: z
          .array(z.string())
          .meta({
            description:
              'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Immutable. The Workload creation timestamp.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
          })
          .exactOptional(),
        ekmProvisioningResponse:
          GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.meta({
            description: 'Optional. Represents the Ekm Provisioning State of the given workload.',
          }).exactOptional(),
        enableSovereignControls: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
          })
          .exactOptional(),
        fedrampHighSettings:
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.meta({
            description:
              'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
          }).exactOptional(),
        fedrampModerateSettings:
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.meta({
            description:
              'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
          }).exactOptional(),
        il4Settings: GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.meta({
          description: 'Input only. Immutable. Settings specific to resources needed for IL4.',
        }).exactOptional(),
        kajEnrollmentState: z
          .enum([
            'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
            'KAJ_ENROLLMENT_STATE_PENDING',
            'KAJ_ENROLLMENT_STATE_COMPLETE',
          ])
          .meta({
            description: 'Output only. Represents the KAJ enrollment state of the given workload.',
            readOnly: true,
          })
          .exactOptional(),
        kmsSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.meta({
          description:
            'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. Labels applied to the workload.' })
          .exactOptional(),
        partner: z
          .enum([
            'PARTNER_UNSPECIFIED',
            'LOCAL_CONTROLS_BY_S3NS',
            'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
            'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
            'SOVEREIGN_CONTROLS_BY_PSN',
          ])
          .meta({ description: 'Optional. Partner regime associated with this workload.' })
          .exactOptional(),
        provisionedResourcesParent: z
          .string()
          .meta({
            description:
              'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
          })
          .exactOptional(),
        resourceSettings: z
          .array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema)
          .meta({
            description:
              'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
          })
          .exactOptional(),
        resources: z
          .array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema)
          .meta({
            description:
              'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
            readOnly: true,
          })
          .exactOptional(),
        saaEnrollmentResponse:
          GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.meta({
            description:
              'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
            readOnly: true,
          }).exactOptional(),
        violationNotificationsEnabled: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameAcknowledge: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        comment: z
          .string()
          .meta({
            description:
              'Required. Business justification explaining the need for violation acknowledgement',
          })
          .exactOptional(),
        nonCompliantOrgPolicy: z
          .string()
          .meta({
            description:
              'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRestrictAllowedResources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        restrictionType: z
          .enum([
            'RESTRICTION_TYPE_UNSPECIFIED',
            'ALLOW_ALL_GCP_RESOURCES',
            'ALLOW_COMPLIANT_RESOURCES',
            'APPEND_COMPLIANT_RESOURCES',
          ])
          .meta({
            description:
              'Required. The type of restriction for using gcp products in the Workload environment.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentViolations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        'interval.endTime': z.string().exactOptional(),
        'interval.startTime': z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentWorkloads: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentWorkloads: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        externalId: z.string().exactOptional(),
        billingAccount: z
          .string()
          .meta({
            description:
              'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
          })
          .exactOptional(),
        cjisSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.meta({
          description: 'Input only. Immutable. Settings specific to resources needed for CJIS.',
        }).exactOptional(),
        complianceRegime: z
          .enum([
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
          ])
          .meta({
            description: 'Required. Immutable. Compliance Regime associated with this workload.',
          })
          .exactOptional(),
        complianceStatus: GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.meta({
          description: 'Output only. Count of active Violations in the Workload.',
          readOnly: true,
        }).exactOptional(),
        compliantButDisallowedServices: z
          .array(z.string())
          .meta({
            description:
              'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Immutable. The Workload creation timestamp.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
          })
          .exactOptional(),
        ekmProvisioningResponse:
          GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.meta({
            description: 'Optional. Represents the Ekm Provisioning State of the given workload.',
          }).exactOptional(),
        enableSovereignControls: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
          })
          .exactOptional(),
        fedrampHighSettings:
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.meta({
            description:
              'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
          }).exactOptional(),
        fedrampModerateSettings:
          GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.meta({
            description:
              'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
          }).exactOptional(),
        il4Settings: GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.meta({
          description: 'Input only. Immutable. Settings specific to resources needed for IL4.',
        }).exactOptional(),
        kajEnrollmentState: z
          .enum([
            'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
            'KAJ_ENROLLMENT_STATE_PENDING',
            'KAJ_ENROLLMENT_STATE_COMPLETE',
          ])
          .meta({
            description: 'Output only. Represents the KAJ enrollment state of the given workload.',
            readOnly: true,
          })
          .exactOptional(),
        kmsSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.meta({
          description:
            'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. Labels applied to the workload.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
          })
          .exactOptional(),
        partner: z
          .enum([
            'PARTNER_UNSPECIFIED',
            'LOCAL_CONTROLS_BY_S3NS',
            'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
            'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
            'SOVEREIGN_CONTROLS_BY_PSN',
          ])
          .meta({ description: 'Optional. Partner regime associated with this workload.' })
          .exactOptional(),
        provisionedResourcesParent: z
          .string()
          .meta({
            description:
              'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
          })
          .exactOptional(),
        resourceSettings: z
          .array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema)
          .meta({
            description:
              'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
          })
          .exactOptional(),
        resources: z
          .array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema)
          .meta({
            description:
              'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
            readOnly: true,
          })
          .exactOptional(),
        saaEnrollmentResponse:
          GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.meta({
            description:
              'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
            readOnly: true,
          }).exactOptional(),
        violationNotificationsEnabled: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectTargetAnalyzeWorkloadMove: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        target: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1SourceTargetAnalyzeWorkloadMove: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string(),
        target: z.string(),
        project: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
