import { os } from '@orpc/server'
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

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes',
    tags: ['compositeTypes'],
    description: 'Lists all composite types for Deployment Manager.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(CompositeTypesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes = os
  .route({
    method: 'POST',
    path: '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes',
    tags: ['compositeTypes'],
    description: 'Creates a composite type.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      operation: v.optional(OperationSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
      ),
      status: v.optional(v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED'])),
      templateContents: v.optional(TemplateContentsSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    tags: ['compositeTypes'],
    description: 'Gets information about a specific composite type.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      compositeType: v.string(),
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
  .output(CompositeTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType = os
  .route({
    method: 'PUT',
    path: '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    tags: ['compositeTypes'],
    description: 'Updates a composite type.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      compositeType: v.string(),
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
      operation: v.optional(OperationSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
      ),
      status: v.optional(v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED'])),
      templateContents: v.optional(TemplateContentsSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType = os
  .route({
    method: 'DELETE',
    path: '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    tags: ['compositeTypes'],
    description: 'Deletes a composite type.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      compositeType: v.string(),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType = os
  .route({
    method: 'PATCH',
    path: '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    tags: ['compositeTypes'],
    description: 'Patches a composite type.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      compositeType: v.string(),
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
      operation: v.optional(OperationSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
      ),
      status: v.optional(v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED'])),
      templateContents: v.optional(TemplateContentsSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeployments = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments',
    tags: ['deployments'],
    description: 'Lists all deployments for a given project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(DeploymentsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeployments = os
  .route({
    method: 'POST',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments',
    tags: ['deployments'],
    description:
      'Creates a deployment and all of the resources described by the deployment manifest.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      createPolicy: v.optional(v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE'])),
      preview: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      operation: v.optional(OperationSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
      ),
      target: v.optional(TargetConfigurationSchema),
      update: v.optional(DeploymentUpdateSchema),
      updateTime: v.optional(
        v.pipe(v.string(), v.description('Output only. Update timestamp in RFC3339 text format.')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    tags: ['deployments'],
    description: 'Gets information about a specific deployment.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment = os
  .route({
    method: 'PUT',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    tags: ['deployments'],
    description:
      'Updates a deployment and all of the resources described by the deployment manifest.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
      createPolicy: v.optional(v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE'])),
      deletePolicy: v.optional(v.picklist(['DELETE', 'ABANDON'])),
      preview: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      operation: v.optional(OperationSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
      ),
      target: v.optional(TargetConfigurationSchema),
      update: v.optional(DeploymentUpdateSchema),
      updateTime: v.optional(
        v.pipe(v.string(), v.description('Output only. Update timestamp in RFC3339 text format.')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment = os
  .route({
    method: 'DELETE',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    tags: ['deployments'],
    description: 'Deletes a deployment and all of the resources in the deployment.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
      deletePolicy: v.optional(v.picklist(['DELETE', 'ABANDON'])),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment = os
  .route({
    method: 'PATCH',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    tags: ['deployments'],
    description:
      'Patches a deployment and all of the resources described by the deployment manifest.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
      createPolicy: v.optional(v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE'])),
      deletePolicy: v.optional(v.picklist(['DELETE', 'ABANDON'])),
      preview: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      operation: v.optional(OperationSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Server defined URL for the resource.')),
      ),
      target: v.optional(TargetConfigurationSchema),
      update: v.optional(DeploymentUpdateSchema),
      updateTime: v.optional(
        v.pipe(v.string(), v.description('Output only. Update timestamp in RFC3339 text format.')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreview = os
  .route({
    method: 'POST',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/cancelPreview',
    tags: ['deployments'],
    description: 'Cancels and removes the preview currently associated with the deployment.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/manifests',
    tags: ['manifests'],
    description: 'Lists all manifests for a given deployment.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ManifestsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest =
  os
    .route({
      method: 'GET',
      path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/manifests/{manifest}',
      tags: ['manifests'],
      description: 'Gets information about a specific manifest.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        deployment: v.string(),
        manifest: v.string(),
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
    .output(ManifestSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/resources',
    tags: ['resources'],
    description: 'Lists all resources in a given deployment.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ResourcesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource =
  os
    .route({
      method: 'GET',
      path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/resources/{resource}',
      tags: ['resources'],
      description: 'Gets information about a single resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        deployment: v.string(),
        resource: v.string(),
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
    .output(ResourceSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStop = os
  .route({
    method: 'POST',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/stop',
    tags: ['deployments'],
    description:
      'Stops an ongoing operation. This does not roll back any work that has already been completed, but prevents any new work from being started.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      deployment: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/getIamPolicy',
    tags: ['deployments'],
    description:
      'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      resource: v.string(),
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
      optionsRequestedPolicyVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/setIamPolicy',
    tags: ['deployments'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      resource: v.string(),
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
      policy: v.optional(PolicySchema),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissions =
  os
    .route({
      method: 'POST',
      path: '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/testIamPermissions',
      tags: ['deployments'],
      description: 'Returns permissions that a caller has on the specified resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        resource: v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperations = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/operations',
    tags: ['operations'],
    description: 'Lists all operations for a project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(OperationsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/operations/{operation}',
    tags: ['operations'],
    description: 'Gets information about a specific operation.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      operation: v.string(),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders',
    tags: ['typeProviders'],
    description: 'Lists all resource type providers for Deployment Manager.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(TypeProvidersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders = os
  .route({
    method: 'POST',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders',
    tags: ['typeProviders'],
    description: 'Creates a type provider.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      collectionOverrides: v.optional(
        v.pipe(
          v.array(CollectionOverrideSchema),
          v.description('Allows resource handling overrides for specific collections'),
        ),
      ),
      credential: v.optional(CredentialSchema),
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
      operation: v.optional(OperationSchema),
      options: v.optional(OptionsSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    tags: ['typeProviders'],
    description: 'Gets information about a specific type provider.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      typeProvider: v.string(),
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
  .output(TypeProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider = os
  .route({
    method: 'PUT',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    tags: ['typeProviders'],
    description: 'Updates a type provider.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      typeProvider: v.string(),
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
      collectionOverrides: v.optional(
        v.pipe(
          v.array(CollectionOverrideSchema),
          v.description('Allows resource handling overrides for specific collections'),
        ),
      ),
      credential: v.optional(CredentialSchema),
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
      operation: v.optional(OperationSchema),
      options: v.optional(OptionsSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider = os
  .route({
    method: 'DELETE',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    tags: ['typeProviders'],
    description: 'Deletes a type provider.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      typeProvider: v.string(),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider = os
  .route({
    method: 'PATCH',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    tags: ['typeProviders'],
    description: 'Patches a type provider.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      typeProvider: v.string(),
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
      collectionOverrides: v.optional(
        v.pipe(
          v.array(CollectionOverrideSchema),
          v.description('Allows resource handling overrides for specific collections'),
        ),
      ),
      credential: v.optional(CredentialSchema),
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
      operation: v.optional(OperationSchema),
      options: v.optional(OptionsSchema),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}/types',
    tags: ['typeProviders'],
    description: 'Lists all the type info for a TypeProvider.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      typeProvider: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(TypeProvidersListTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}/types/{type}',
    tags: ['typeProviders'],
    description: 'Gets a type info for a type provided by a TypeProvider.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
      typeProvider: v.string(),
      type: v.string(),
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
  .output(TypeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypes = os
  .route({
    method: 'GET',
    path: '/deploymentmanager/v2beta/projects/{project}/global/types',
    tags: ['types'],
    description: 'Lists all resource types for Deployment Manager.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      project: v.string(),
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
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(TypesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
