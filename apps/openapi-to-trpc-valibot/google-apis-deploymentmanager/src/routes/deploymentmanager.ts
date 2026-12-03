import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(CompositeTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes: t.procedure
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional textual description of the resource; provided by the client when the resource is created.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(CompositeTypeLabelEntrySchema),
            v.description(
              'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
        ),
        status: v.optional(
          v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
        ),
        templateContents: v.optional(
          v.pipe(TemplateContentsSchema, v.description('Files for the template type.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: v.string(),
      }),
    )
    .output(CompositeTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional textual description of the resource; provided by the client when the resource is created.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(CompositeTypeLabelEntrySchema),
            v.description(
              'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
        ),
        status: v.optional(
          v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
        ),
        templateContents: v.optional(
          v.pipe(TemplateContentsSchema, v.description('Files for the template type.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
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
        compositeType: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional textual description of the resource; provided by the client when the resource is created.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(CompositeTypeLabelEntrySchema),
            v.description(
              'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
        ),
        status: v.optional(
          v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
        ),
        templateContents: v.optional(
          v.pipe(TemplateContentsSchema, v.description('Files for the template type.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeployments: t.procedure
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
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(DeploymentsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeployments: t.procedure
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
        createPolicy: v.optional(v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE'])),
        preview: v.optional(v.boolean()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional user-provided description of the deployment.'),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(DeploymentLabelEntrySchema),
            v.description(
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
            ),
          ),
        ),
        manifest: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
        ),
        target: v.optional(
          v.pipe(
            TargetConfigurationSchema,
            v.description(
              '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            DeploymentUpdateSchema,
            v.description(
              'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update timestamp in RFC3339 text format.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: v.string(),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: v.string(),
        createPolicy: v.optional(v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE'])),
        deletePolicy: v.optional(v.picklist(['DELETE', 'ABANDON'])),
        preview: v.optional(v.boolean()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional user-provided description of the deployment.'),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(DeploymentLabelEntrySchema),
            v.description(
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
            ),
          ),
        ),
        manifest: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
        ),
        target: v.optional(
          v.pipe(
            TargetConfigurationSchema,
            v.description(
              '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            DeploymentUpdateSchema,
            v.description(
              'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update timestamp in RFC3339 text format.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: v.string(),
        deletePolicy: v.optional(v.picklist(['DELETE', 'ABANDON'])),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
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
        deployment: v.string(),
        createPolicy: v.optional(v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE'])),
        deletePolicy: v.optional(v.picklist(['DELETE', 'ABANDON'])),
        preview: v.optional(v.boolean()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional user-provided description of the deployment.'),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(DeploymentLabelEntrySchema),
            v.description(
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
            ),
          ),
        ),
        manifest: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
        ),
        target: v.optional(
          v.pipe(
            TargetConfigurationSchema,
            v.description(
              '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            DeploymentUpdateSchema,
            v.description(
              'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update timestamp in RFC3339 text format.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreview: t.procedure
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
        deployment: v.string(),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests: t.procedure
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
        deployment: v.string(),
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ManifestsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest: t.procedure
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
        deployment: v.string(),
        manifest: v.string(),
      }),
    )
    .output(ManifestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources: t.procedure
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
        deployment: v.string(),
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ResourcesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource: t.procedure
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
        deployment: v.string(),
        resource: v.string(),
      }),
    )
    .output(ResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStop: t.procedure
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
        deployment: v.string(),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy: t.procedure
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
        resource: v.string(),
        optionsRequestedPolicyVersion: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicy: t.procedure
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
        resource: v.string(),
        bindings: v.optional(
          v.pipe(
            v.array(BindingSchema),
            v.description(
              "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
            ),
          ),
        ),
        policy: v.optional(
          v.pipe(
            PolicySchema,
            v.description(
              "REQUIRED: The complete policy to be applied to the 'resource'. The size of the policy is limited to a few 10s of KB. An empty policy is in general a valid policy but certain services (like Projects) might reject them.",
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissions: t.procedure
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
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
            ),
          ),
        ),
      }),
    )
    .output(TestPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperations: t.procedure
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
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(OperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation: t.procedure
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
        operation: v.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: t.procedure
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
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(TypeProvidersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: t.procedure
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
        collectionOverrides: v.optional(
          v.pipe(
            v.array(CollectionOverrideSchema),
            v.description('Allows resource handling overrides for specific collections'),
          ),
        ),
        credential: v.optional(
          v.pipe(
            CredentialSchema,
            v.description('Credential used when interacting with this type.'),
          ),
        ),
        customCertificateAuthorityRoots: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional textual description of the resource; provided by the client when the resource is created.',
            ),
          ),
        ),
        descriptorUrl: v.optional(
          v.pipe(v.string(), v.description('Descriptor Url for the this type provider.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier for the resource defined by the server.'),
          ),
        ),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(TypeProviderLabelEntrySchema),
            v.description(
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            OptionsSchema,
            v.description('Options to apply when handling any resources in this service.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: v.string(),
      }),
    )
    .output(TypeProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: v.string(),
        collectionOverrides: v.optional(
          v.pipe(
            v.array(CollectionOverrideSchema),
            v.description('Allows resource handling overrides for specific collections'),
          ),
        ),
        credential: v.optional(
          v.pipe(
            CredentialSchema,
            v.description('Credential used when interacting with this type.'),
          ),
        ),
        customCertificateAuthorityRoots: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional textual description of the resource; provided by the client when the resource is created.',
            ),
          ),
        ),
        descriptorUrl: v.optional(
          v.pipe(v.string(), v.description('Descriptor Url for the this type provider.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier for the resource defined by the server.'),
          ),
        ),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(TypeProviderLabelEntrySchema),
            v.description(
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            OptionsSchema,
            v.description('Options to apply when handling any resources in this service.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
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
        typeProvider: v.string(),
        collectionOverrides: v.optional(
          v.pipe(
            v.array(CollectionOverrideSchema),
            v.description('Allows resource handling overrides for specific collections'),
          ),
        ),
        credential: v.optional(
          v.pipe(
            CredentialSchema,
            v.description('Credential used when interacting with this type.'),
          ),
        ),
        customCertificateAuthorityRoots: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional textual description of the resource; provided by the client when the resource is created.',
            ),
          ),
        ),
        descriptorUrl: v.optional(
          v.pipe(v.string(), v.description('Descriptor Url for the this type provider.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier for the resource defined by the server.'),
          ),
        ),
        insertTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp in RFC3339 text format.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(TypeProviderLabelEntrySchema),
            v.description(
              'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            OperationSchema,
            v.description(
              'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            OptionsSchema,
            v.description('Options to apply when handling any resources in this service.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes: t.procedure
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
        typeProvider: v.string(),
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(TypeProvidersListTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType: t.procedure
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
        typeProvider: v.string(),
        type: v.string(),
      }),
    )
    .output(TypeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypes: t.procedure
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
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(TypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
