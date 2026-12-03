import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleCloudRunV2BinaryAuthorizationSchema,
  GoogleCloudRunV2ConditionSchema,
  GoogleCloudRunV2ExecutionReferenceSchema,
  GoogleCloudRunV2ExecutionTemplateSchema,
  GoogleCloudRunV2ListExecutionsResponseSchema,
  GoogleCloudRunV2ListJobsResponseSchema,
  GoogleCloudRunV2ListRevisionsResponseSchema,
  GoogleCloudRunV2ListServicesResponseSchema,
  GoogleCloudRunV2ListTasksResponseSchema,
  GoogleCloudRunV2OverridesSchema,
  GoogleCloudRunV2RevisionSchema,
  GoogleCloudRunV2RevisionTemplateSchema,
  GoogleCloudRunV2ServiceScalingSchema,
  GoogleCloudRunV2TrafficTargetSchema,
  GoogleCloudRunV2TrafficTargetStatusSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
} from './components'

export const contract = {
  getV2Name: oc
    .route({
      method: 'GET',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Gets information about a Revision.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRunV2RevisionSchema),
  deleteV2Name: oc
    .route({
      method: 'DELETE',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Deletes a Revision.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  patchV2Name: oc
    .route({
      method: 'PATCH',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Updates a Service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
          })
          .exactOptional(),
        binaryAuthorization: GoogleCloudRunV2BinaryAuthorizationSchema.exactOptional(),
        client: z
          .string()
          .meta({ description: 'Arbitrary identifier for the API client.' })
          .exactOptional(),
        clientVersion: z
          .string()
          .meta({ description: 'Arbitrary version identifier for the API client.' })
          .exactOptional(),
        conditions: z
          .array(GoogleCloudRunV2ConditionSchema)
          .meta({
            description:
              'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The creation time.', readOnly: true })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description: 'Output only. Email address of the authenticated creator.',
            readOnly: true,
          })
          .exactOptional(),
        customAudiences: z
          .array(z.string())
          .meta({
            description:
              'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
          })
          .exactOptional(),
        defaultUriDisabled: z
          .boolean()
          .meta({
            description: 'Optional. Disables public resolution of the default URI of this service.',
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({ description: 'Output only. The deletion time.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'User-provided description of the Service. This field currently has a 512-character limit.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            readOnly: true,
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. For a deleted resource, the time after which it will be permamently deleted.',
            readOnly: true,
          })
          .exactOptional(),
        generation: z
          .string()
          .meta({
            description:
              'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            readOnly: true,
          })
          .exactOptional(),
        ingress: z
          .enum([
            'INGRESS_TRAFFIC_UNSPECIFIED',
            'INGRESS_TRAFFIC_ALL',
            'INGRESS_TRAFFIC_INTERNAL_ONLY',
            'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
          ])
          .meta({
            description:
              'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
          })
          .exactOptional(),
        lastModifier: z
          .string()
          .meta({
            description: 'Output only. Email address of the last authenticated modifier.',
            readOnly: true,
          })
          .exactOptional(),
        latestCreatedRevision: z
          .string()
          .meta({
            description:
              'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        latestReadyRevision: z
          .string()
          .meta({
            description:
              'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        launchStage: z
          .enum([
            'LAUNCH_STAGE_UNSPECIFIED',
            'UNIMPLEMENTED',
            'PRELAUNCH',
            'EARLY_ACCESS',
            'ALPHA',
            'BETA',
            'GA',
            'DEPRECATED',
          ])
          .meta({
            description:
              'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
          })
          .exactOptional(),
        observedGeneration: z
          .string()
          .meta({
            description:
              'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            readOnly: true,
          })
          .exactOptional(),
        reconciling: z
          .boolean()
          .meta({
            description:
              'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
            readOnly: true,
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
          .exactOptional(),
        scaling: GoogleCloudRunV2ServiceScalingSchema.exactOptional(),
        template: GoogleCloudRunV2RevisionTemplateSchema.exactOptional(),
        terminalCondition: GoogleCloudRunV2ConditionSchema.exactOptional(),
        traffic: z
          .array(GoogleCloudRunV2TrafficTargetSchema)
          .meta({
            description:
              'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
          })
          .exactOptional(),
        trafficStatuses: z
          .array(GoogleCloudRunV2TrafficTargetStatusSchema)
          .meta({
            description:
              'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The last-modified time.', readOnly: true })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description: 'Output only. The main URI in which this Service is serving traffic.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2NameOperations: oc
    .route({
      method: 'GET',
      path: '/v2/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema),
  postV2NameCancel: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:cancel',
      tags: ['projects'],
      description: 'Cancels an Execution.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
          })
          .exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'Indicates that the request should be validated without actually cancelling any resources.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2NameRun: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:run',
      tags: ['projects'],
      description: 'Triggers creation of a new Execution of this Job.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
          })
          .exactOptional(),
        overrides: GoogleCloudRunV2OverridesSchema.exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'Indicates that the request should be validated without actually deleting any resources.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2NameWait: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:wait',
      tags: ['projects'],
      description:
        'Waits until the specified long-running operation is done or reaches at most a specified timeout, returning the latest state. If the operation is already done, the latest state is immediately returned. If the timeout specified is greater than the default HTTP/RPC timeout, the HTTP/RPC timeout is used. If the server does not support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Note that this method is on a best-effort basis. It may return the latest state before the specified timeout (including immediately), meaning even an immediate response is no guarantee that the operation is done.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        timeout: z
          .string()
          .meta({
            description:
              'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2ParentExecutions: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/executions',
      tags: ['projects'],
      description: 'Lists Executions from a Job.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudRunV2ListExecutionsResponseSchema),
  getV2ParentJobs: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/jobs',
      tags: ['projects'],
      description: 'Lists Jobs.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudRunV2ListJobsResponseSchema),
  postV2ParentJobs: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/jobs',
      tags: ['projects'],
      description: 'Creates a Job.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        jobId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
          })
          .exactOptional(),
        binaryAuthorization: GoogleCloudRunV2BinaryAuthorizationSchema.exactOptional(),
        client: z
          .string()
          .meta({ description: 'Arbitrary identifier for the API client.' })
          .exactOptional(),
        clientVersion: z
          .string()
          .meta({ description: 'Arbitrary version identifier for the API client.' })
          .exactOptional(),
        conditions: z
          .array(GoogleCloudRunV2ConditionSchema)
          .meta({
            description:
              'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The creation time.', readOnly: true })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description: 'Output only. Email address of the authenticated creator.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({ description: 'Output only. The deletion time.', readOnly: true })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            readOnly: true,
          })
          .exactOptional(),
        executionCount: z
          .int32()
          .meta({
            description: 'Output only. Number of executions created for this job.',
            readOnly: true,
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. For a deleted resource, the time after which it will be permamently deleted.',
            readOnly: true,
          })
          .exactOptional(),
        generation: z
          .string()
          .meta({
            description:
              'Output only. A number that monotonically increases every time the user modifies the desired state.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
          })
          .exactOptional(),
        lastModifier: z
          .string()
          .meta({
            description: 'Output only. Email address of the last authenticated modifier.',
            readOnly: true,
          })
          .exactOptional(),
        latestCreatedExecution: GoogleCloudRunV2ExecutionReferenceSchema.exactOptional(),
        launchStage: z
          .enum([
            'LAUNCH_STAGE_UNSPECIFIED',
            'UNIMPLEMENTED',
            'PRELAUNCH',
            'EARLY_ACCESS',
            'ALPHA',
            'BETA',
            'GA',
            'DEPRECATED',
          ])
          .meta({
            description:
              'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
          })
          .exactOptional(),
        observedGeneration: z
          .string()
          .meta({
            description:
              'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        reconciling: z
          .boolean()
          .meta({
            description:
              'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
            readOnly: true,
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
          .exactOptional(),
        template: GoogleCloudRunV2ExecutionTemplateSchema.exactOptional(),
        terminalCondition: GoogleCloudRunV2ConditionSchema.exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The last-modified time.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2ParentRevisions: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/revisions',
      tags: ['projects'],
      description: 'Lists Revisions from a given Service, or from a given location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudRunV2ListRevisionsResponseSchema),
  getV2ParentServices: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/services',
      tags: ['projects'],
      description: 'Lists Services.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudRunV2ListServicesResponseSchema),
  postV2ParentServices: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/services',
      tags: ['projects'],
      description: 'Creates a new Service in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
          })
          .exactOptional(),
        binaryAuthorization: GoogleCloudRunV2BinaryAuthorizationSchema.exactOptional(),
        client: z
          .string()
          .meta({ description: 'Arbitrary identifier for the API client.' })
          .exactOptional(),
        clientVersion: z
          .string()
          .meta({ description: 'Arbitrary version identifier for the API client.' })
          .exactOptional(),
        conditions: z
          .array(GoogleCloudRunV2ConditionSchema)
          .meta({
            description:
              'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The creation time.', readOnly: true })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description: 'Output only. Email address of the authenticated creator.',
            readOnly: true,
          })
          .exactOptional(),
        customAudiences: z
          .array(z.string())
          .meta({
            description:
              'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
          })
          .exactOptional(),
        defaultUriDisabled: z
          .boolean()
          .meta({
            description: 'Optional. Disables public resolution of the default URI of this service.',
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({ description: 'Output only. The deletion time.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'User-provided description of the Service. This field currently has a 512-character limit.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            readOnly: true,
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. For a deleted resource, the time after which it will be permamently deleted.',
            readOnly: true,
          })
          .exactOptional(),
        generation: z
          .string()
          .meta({
            description:
              'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            readOnly: true,
          })
          .exactOptional(),
        ingress: z
          .enum([
            'INGRESS_TRAFFIC_UNSPECIFIED',
            'INGRESS_TRAFFIC_ALL',
            'INGRESS_TRAFFIC_INTERNAL_ONLY',
            'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
          ])
          .meta({
            description:
              'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
          })
          .exactOptional(),
        lastModifier: z
          .string()
          .meta({
            description: 'Output only. Email address of the last authenticated modifier.',
            readOnly: true,
          })
          .exactOptional(),
        latestCreatedRevision: z
          .string()
          .meta({
            description:
              'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        latestReadyRevision: z
          .string()
          .meta({
            description:
              'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        launchStage: z
          .enum([
            'LAUNCH_STAGE_UNSPECIFIED',
            'UNIMPLEMENTED',
            'PRELAUNCH',
            'EARLY_ACCESS',
            'ALPHA',
            'BETA',
            'GA',
            'DEPRECATED',
          ])
          .meta({
            description:
              'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
          })
          .exactOptional(),
        observedGeneration: z
          .string()
          .meta({
            description:
              'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            readOnly: true,
          })
          .exactOptional(),
        reconciling: z
          .boolean()
          .meta({
            description:
              'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
            readOnly: true,
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
          .exactOptional(),
        scaling: GoogleCloudRunV2ServiceScalingSchema.exactOptional(),
        template: GoogleCloudRunV2RevisionTemplateSchema.exactOptional(),
        terminalCondition: GoogleCloudRunV2ConditionSchema.exactOptional(),
        traffic: z
          .array(GoogleCloudRunV2TrafficTargetSchema)
          .meta({
            description:
              'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
          })
          .exactOptional(),
        trafficStatuses: z
          .array(GoogleCloudRunV2TrafficTargetStatusSchema)
          .meta({
            description:
              'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The last-modified time.', readOnly: true })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description: 'Output only. The main URI in which this Service is serving traffic.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2ParentTasks: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/tasks',
      tags: ['projects'],
      description: 'Lists Tasks from an Execution of a Job.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudRunV2ListTasksResponseSchema),
  getV2ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v2/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the IAM Access Control policy currently in effect for the given Cloud Run Service. This result does not include any inherited policies.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV2ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v2/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the IAM Access control policy for the specified Service. Overwrites any existing policy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        policy: GoogleIamV1PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV2ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v2/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified Project. There are no permissions required for making this API call.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema),
}
