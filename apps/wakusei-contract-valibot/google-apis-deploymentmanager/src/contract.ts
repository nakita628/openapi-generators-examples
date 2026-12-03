import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes: oc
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
    .output(CompositeTypesListResponseSchema),
  postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes: oc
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
        status: v.optional(
          v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
        ),
        templateContents: v.optional(TemplateContentsSchema),
      }),
    )
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: oc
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
    .output(CompositeTypeSchema),
  putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: oc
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
        status: v.optional(
          v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
        ),
        templateContents: v.optional(TemplateContentsSchema),
      }),
    )
    .output(OperationSchema),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: oc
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
    .output(OperationSchema),
  patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: oc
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
        status: v.optional(
          v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
        ),
        templateContents: v.optional(TemplateContentsSchema),
      }),
    )
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeployments: oc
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
    .output(DeploymentsListResponseSchema),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeployments: oc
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
          v.pipe(
            v.string(),
            v.description('Output only. Update timestamp in RFC3339 text format.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: oc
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
    .output(DeploymentSchema),
  putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: oc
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
          v.pipe(
            v.string(),
            v.description('Output only. Update timestamp in RFC3339 text format.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: oc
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
    .output(OperationSchema),
  patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: oc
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
          v.pipe(
            v.string(),
            v.description('Output only. Update timestamp in RFC3339 text format.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreview: oc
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
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests: oc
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
    .output(ManifestsListResponseSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest: oc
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
    .output(ManifestSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources: oc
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
    .output(ResourcesListResponseSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource: oc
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
    .output(ResourceSchema),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStop: oc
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
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy: oc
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
    .output(PolicySchema),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicy: oc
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
    .output(PolicySchema),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissions: oc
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
    .output(TestPermissionsResponseSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperations: oc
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
    .output(OperationsListResponseSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation: oc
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
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: oc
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
    .output(TypeProvidersListResponseSchema),
  postDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: oc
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
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: oc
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
    .output(TypeProviderSchema),
  putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: oc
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
    .output(OperationSchema),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: oc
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
    .output(OperationSchema),
  patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: oc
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
    .output(OperationSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes: oc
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
    .output(TypeProvidersListTypesResponseSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType: oc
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
    .output(TypeInfoSchema),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypes: oc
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
    .output(TypesListResponseSchema),
}
