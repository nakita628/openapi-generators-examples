import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BindingSchema,
  CollectionOverrideSchema,
  CompositeTypeLabelEntrySchema,
  CompositeTypeSchema,
  CompositeTypesListResponseSchema,
  CredentialSchema,
  DeploymentLabelEntrySchema,
  DeploymentSchema,
  DeploymentUpdateSchema,
  DeploymentsListResponseSchema,
  ManifestSchema,
  ManifestsListResponseSchema,
  OperationSchema,
  OperationsListResponseSchema,
  OptionsSchema,
  PolicySchema,
  ResourceSchema,
  ResourcesListResponseSchema,
  TargetConfigurationSchema,
  TemplateContentsSchema,
  TestPermissionsResponseSchema,
  TypeInfoSchema,
  TypeProviderLabelEntrySchema,
  TypeProviderSchema,
  TypeProvidersListResponseSchema,
  TypeProvidersListTypesResponseSchema,
  TypesListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const deploymentmanagerRouter = t.router({
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes: t.procedure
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
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(CompositeTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes: t.procedure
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
        description: z
          .string()
          .meta({
            description:
              'An optional textual description of the resource; provided by the client when the resource is created.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(CompositeTypeLabelEntrySchema)
          .meta({
            description:
              'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Server defined URL for the resource.' })
          .exactOptional(),
        status: z
          .enum(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED'])
          .exactOptional(),
        templateContents: TemplateContentsSchema.meta({
          description: 'Files for the template type.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: z.string(),
      }),
    )
    .output(CompositeTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: z.string(),
        description: z
          .string()
          .meta({
            description:
              'An optional textual description of the resource; provided by the client when the resource is created.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(CompositeTypeLabelEntrySchema)
          .meta({
            description:
              'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Server defined URL for the resource.' })
          .exactOptional(),
        status: z
          .enum(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED'])
          .exactOptional(),
        templateContents: TemplateContentsSchema.meta({
          description: 'Files for the template type.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: z.string(),
        description: z
          .string()
          .meta({
            description:
              'An optional textual description of the resource; provided by the client when the resource is created.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(CompositeTypeLabelEntrySchema)
          .meta({
            description:
              'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Server defined URL for the resource.' })
          .exactOptional(),
        status: z
          .enum(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED'])
          .exactOptional(),
        templateContents: TemplateContentsSchema.meta({
          description: 'Files for the template type.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeployments: t.procedure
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
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(DeploymentsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeployments: t.procedure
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
        createPolicy: z.enum(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']).exactOptional(),
        preview: z.boolean().exactOptional(),
        description: z
          .string()
          .meta({ description: 'An optional user-provided description of the deployment.' })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(DeploymentLabelEntrySchema)
          .meta({
            description:
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          })
          .exactOptional(),
        manifest: z
          .string()
          .meta({
            description:
              'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Server defined URL for the resource.' })
          .exactOptional(),
        target: TargetConfigurationSchema.meta({
          description:
            '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
        }).exactOptional(),
        update: DeploymentUpdateSchema.meta({
          description:
            'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Update timestamp in RFC3339 text format.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: z.string(),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: z.string(),
        createPolicy: z.enum(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']).exactOptional(),
        deletePolicy: z.enum(['DELETE', 'ABANDON']).exactOptional(),
        preview: z.boolean().exactOptional(),
        description: z
          .string()
          .meta({ description: 'An optional user-provided description of the deployment.' })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(DeploymentLabelEntrySchema)
          .meta({
            description:
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          })
          .exactOptional(),
        manifest: z
          .string()
          .meta({
            description:
              'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Server defined URL for the resource.' })
          .exactOptional(),
        target: TargetConfigurationSchema.meta({
          description:
            '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
        }).exactOptional(),
        update: DeploymentUpdateSchema.meta({
          description:
            'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Update timestamp in RFC3339 text format.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: z.string(),
        deletePolicy: z.enum(['DELETE', 'ABANDON']).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: z.string(),
        createPolicy: z.enum(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']).exactOptional(),
        deletePolicy: z.enum(['DELETE', 'ABANDON']).exactOptional(),
        preview: z.boolean().exactOptional(),
        description: z
          .string()
          .meta({ description: 'An optional user-provided description of the deployment.' })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(DeploymentLabelEntrySchema)
          .meta({
            description:
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          })
          .exactOptional(),
        manifest: z
          .string()
          .meta({
            description:
              'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Server defined URL for the resource.' })
          .exactOptional(),
        target: TargetConfigurationSchema.meta({
          description:
            '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
        }).exactOptional(),
        update: DeploymentUpdateSchema.meta({
          description:
            'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Update timestamp in RFC3339 text format.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreview: t.procedure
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
        deployment: z.string(),
        fingerprint: z
          .string()
          .meta({
            description:
              'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests: t.procedure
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
        deployment: z.string(),
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ManifestsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest: t.procedure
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
        deployment: z.string(),
        manifest: z.string(),
      }),
    )
    .output(ManifestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources: t.procedure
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
        deployment: z.string(),
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ResourcesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource: t.procedure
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
        deployment: z.string(),
        resource: z.string(),
      }),
    )
    .output(ResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStop: t.procedure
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
        deployment: z.string(),
        fingerprint: z
          .string()
          .meta({
            description:
              'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy: t.procedure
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
        resource: z.string(),
        optionsRequestedPolicyVersion: z.int().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicy: t.procedure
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
        resource: z.string(),
        bindings: z
          .array(BindingSchema)
          .meta({
            description:
              "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
          })
          .exactOptional(),
        policy: PolicySchema.meta({
          description:
            "REQUIRED: The complete policy to be applied to the 'resource'. The size of the policy is limited to a few 10s of KB. An empty policy is in general a valid policy but certain services (like Projects) might reject them.",
        }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissions: t.procedure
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
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
          })
          .exactOptional(),
      }),
    )
    .output(TestPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperations: t.procedure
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
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(OperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation: t.procedure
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
        operation: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: t.procedure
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
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(TypeProvidersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: t.procedure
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
        collectionOverrides: z
          .array(CollectionOverrideSchema)
          .meta({ description: 'Allows resource handling overrides for specific collections' })
          .exactOptional(),
        credential: CredentialSchema.meta({
          description: 'Credential used when interacting with this type.',
        }).exactOptional(),
        customCertificateAuthorityRoots: z
          .array(z.string())
          .meta({
            description:
              'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'An optional textual description of the resource; provided by the client when the resource is created.',
          })
          .exactOptional(),
        descriptorUrl: z
          .string()
          .meta({ description: 'Descriptor Url for the this type provider.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Output only. Unique identifier for the resource defined by the server.',
          })
          .exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(TypeProviderLabelEntrySchema)
          .meta({
            description:
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
        }).exactOptional(),
        options: OptionsSchema.meta({
          description: 'Options to apply when handling any resources in this service.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Self link for the type provider.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: z.string(),
      }),
    )
    .output(TypeProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: z.string(),
        collectionOverrides: z
          .array(CollectionOverrideSchema)
          .meta({ description: 'Allows resource handling overrides for specific collections' })
          .exactOptional(),
        credential: CredentialSchema.meta({
          description: 'Credential used when interacting with this type.',
        }).exactOptional(),
        customCertificateAuthorityRoots: z
          .array(z.string())
          .meta({
            description:
              'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'An optional textual description of the resource; provided by the client when the resource is created.',
          })
          .exactOptional(),
        descriptorUrl: z
          .string()
          .meta({ description: 'Descriptor Url for the this type provider.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Output only. Unique identifier for the resource defined by the server.',
          })
          .exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(TypeProviderLabelEntrySchema)
          .meta({
            description:
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
        }).exactOptional(),
        options: OptionsSchema.meta({
          description: 'Options to apply when handling any resources in this service.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Self link for the type provider.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: z.string(),
        collectionOverrides: z
          .array(CollectionOverrideSchema)
          .meta({ description: 'Allows resource handling overrides for specific collections' })
          .exactOptional(),
        credential: CredentialSchema.meta({
          description: 'Credential used when interacting with this type.',
        }).exactOptional(),
        customCertificateAuthorityRoots: z
          .array(z.string())
          .meta({
            description:
              'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'An optional textual description of the resource; provided by the client when the resource is created.',
          })
          .exactOptional(),
        descriptorUrl: z
          .string()
          .meta({ description: 'Descriptor Url for the this type provider.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Output only. Unique identifier for the resource defined by the server.',
          })
          .exactOptional(),
        insertTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
          .exactOptional(),
        labels: z
          .array(TypeProviderLabelEntrySchema)
          .meta({
            description:
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          })
          .exactOptional(),
        operation: OperationSchema.meta({
          description:
            'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
        }).exactOptional(),
        options: OptionsSchema.meta({
          description: 'Options to apply when handling any resources in this service.',
        }).exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Output only. Self link for the type provider.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes: t.procedure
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
        typeProvider: z.string(),
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(TypeProvidersListTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType: t.procedure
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
        typeProvider: z.string(),
        type: z.string(),
      }),
    )
    .output(TypeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypes: t.procedure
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
        filter: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(TypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
