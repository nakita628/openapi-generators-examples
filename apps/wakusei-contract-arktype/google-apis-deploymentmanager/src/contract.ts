import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        project: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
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
      type({
        project: type('string'),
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
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'id?': type('string'),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(CompositeTypeLabelEntrySchema)
          .array()
          .describe(
            'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'name?': type('string').describe(
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
        ),
        'operation?': OperationSchema,
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'status?': type("'UNKNOWN_STATUS' | 'DEPRECATED' | 'EXPERIMENTAL' | 'SUPPORTED'"),
        'templateContents?': TemplateContentsSchema,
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
      type({
        project: type('string'),
        compositeType: type('string'),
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
      type({
        project: type('string'),
        compositeType: type('string'),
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
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'id?': type('string'),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(CompositeTypeLabelEntrySchema)
          .array()
          .describe(
            'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'name?': type('string').describe(
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
        ),
        'operation?': OperationSchema,
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'status?': type("'UNKNOWN_STATUS' | 'DEPRECATED' | 'EXPERIMENTAL' | 'SUPPORTED'"),
        'templateContents?': TemplateContentsSchema,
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
      type({
        project: type('string'),
        compositeType: type('string'),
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
      type({
        project: type('string'),
        compositeType: type('string'),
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
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'id?': type('string'),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(CompositeTypeLabelEntrySchema)
          .array()
          .describe(
            'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'name?': type('string').describe(
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
        ),
        'operation?': OperationSchema,
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'status?': type("'UNKNOWN_STATUS' | 'DEPRECATED' | 'EXPERIMENTAL' | 'SUPPORTED'"),
        'templateContents?': TemplateContentsSchema,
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
      type({
        project: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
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
      type({
        project: type('string'),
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
        'createPolicy?': type("'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'"),
        'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'description?': type('string').describe(
          'An optional user-provided description of the deployment.',
        ),
        'fingerprint?': type('string').describe(
          'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
        ),
        'id?': type('string'),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(DeploymentLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'manifest?': type('string').describe(
          'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
        ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema,
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'target?': TargetConfigurationSchema,
        'update?': DeploymentUpdateSchema,
        'updateTime?': type('string').describe(
          'Output only. Update timestamp in RFC3339 text format.',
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
      type({
        project: type('string'),
        deployment: type('string'),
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
      type({
        project: type('string'),
        deployment: type('string'),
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
        'createPolicy?': type("'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'"),
        'deletePolicy?': type("'DELETE' | 'ABANDON'"),
        'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'description?': type('string').describe(
          'An optional user-provided description of the deployment.',
        ),
        'fingerprint?': type('string').describe(
          'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
        ),
        'id?': type('string'),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(DeploymentLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'manifest?': type('string').describe(
          'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
        ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema,
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'target?': TargetConfigurationSchema,
        'update?': DeploymentUpdateSchema,
        'updateTime?': type('string').describe(
          'Output only. Update timestamp in RFC3339 text format.',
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
      type({
        project: type('string'),
        deployment: type('string'),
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
        'deletePolicy?': type("'DELETE' | 'ABANDON'"),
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
      type({
        project: type('string'),
        deployment: type('string'),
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
        'createPolicy?': type("'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'"),
        'deletePolicy?': type("'DELETE' | 'ABANDON'"),
        'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'description?': type('string').describe(
          'An optional user-provided description of the deployment.',
        ),
        'fingerprint?': type('string').describe(
          'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
        ),
        'id?': type('string'),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(DeploymentLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'manifest?': type('string').describe(
          'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
        ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema,
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'target?': TargetConfigurationSchema,
        'update?': DeploymentUpdateSchema,
        'updateTime?': type('string').describe(
          'Output only. Update timestamp in RFC3339 text format.',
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
      type({
        project: type('string'),
        deployment: type('string'),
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
        'fingerprint?': type('string').describe(
          'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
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
      type({
        project: type('string'),
        deployment: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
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
      type({
        project: type('string'),
        deployment: type('string'),
        manifest: type('string'),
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
      type({
        project: type('string'),
        deployment: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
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
      type({
        project: type('string'),
        deployment: type('string'),
        resource: type('string'),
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
      type({
        project: type('string'),
        deployment: type('string'),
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
        'fingerprint?': type('string').describe(
          'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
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
      type({
        project: type('string'),
        resource: type('string'),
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
        'optionsRequestedPolicyVersion?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        project: type('string'),
        resource: type('string'),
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
        'bindings?': type(BindingSchema)
          .array()
          .describe(
            "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
          ),
        'etag?': type('string').describe(
          "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
        ),
        'policy?': PolicySchema,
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
      type({
        project: type('string'),
        resource: type('string'),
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
        'permissions?': type('string[]').describe(
          "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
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
      type({
        project: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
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
      type({
        project: type('string'),
        operation: type('string'),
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
      type({
        project: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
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
      type({
        project: type('string'),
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
        'collectionOverrides?': type(CollectionOverrideSchema)
          .array()
          .describe('Allows resource handling overrides for specific collections'),
        'credential?': CredentialSchema,
        'customCertificateAuthorityRoots?': type('string[]').describe(
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
        ),
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'descriptorUrl?': type('string').describe('Descriptor Url for the this type provider.'),
        'id?': type('string').describe(
          'Output only. Unique identifier for the resource defined by the server.',
        ),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(TypeProviderLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema,
        'options?': OptionsSchema,
        'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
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
      type({
        project: type('string'),
        typeProvider: type('string'),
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
      type({
        project: type('string'),
        typeProvider: type('string'),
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
        'collectionOverrides?': type(CollectionOverrideSchema)
          .array()
          .describe('Allows resource handling overrides for specific collections'),
        'credential?': CredentialSchema,
        'customCertificateAuthorityRoots?': type('string[]').describe(
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
        ),
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'descriptorUrl?': type('string').describe('Descriptor Url for the this type provider.'),
        'id?': type('string').describe(
          'Output only. Unique identifier for the resource defined by the server.',
        ),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(TypeProviderLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema,
        'options?': OptionsSchema,
        'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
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
      type({
        project: type('string'),
        typeProvider: type('string'),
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
      type({
        project: type('string'),
        typeProvider: type('string'),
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
        'collectionOverrides?': type(CollectionOverrideSchema)
          .array()
          .describe('Allows resource handling overrides for specific collections'),
        'credential?': CredentialSchema,
        'customCertificateAuthorityRoots?': type('string[]').describe(
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
        ),
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'descriptorUrl?': type('string').describe('Descriptor Url for the this type provider.'),
        'id?': type('string').describe(
          'Output only. Unique identifier for the resource defined by the server.',
        ),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(TypeProviderLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema,
        'options?': OptionsSchema,
        'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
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
      type({
        project: type('string'),
        typeProvider: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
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
      type({
        project: type('string'),
        typeProvider: type('string'),
        type: type('string'),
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
      type({
        project: type('string'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
      }),
    )
    .output(TypesListResponseSchema),
}
