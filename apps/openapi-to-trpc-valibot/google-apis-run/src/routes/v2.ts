import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Name: t.procedure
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
    .output(GoogleCloudRunV2RevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
        validateOnly: v.optional(v.boolean()),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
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
        allowMissing: v.optional(v.boolean()),
        validateOnly: v.optional(v.boolean()),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
            ),
          ),
        ),
        binaryAuthorization: v.optional(
          v.pipe(
            GoogleCloudRunV2BinaryAuthorizationSchema,
            v.description('Settings for the Binary Authorization feature.'),
          ),
        ),
        client: v.optional(
          v.pipe(v.string(), v.description('Arbitrary identifier for the API client.')),
        ),
        clientVersion: v.optional(
          v.pipe(v.string(), v.description('Arbitrary version identifier for the API client.')),
        ),
        conditions: v.optional(
          v.pipe(
            v.array(GoogleCloudRunV2ConditionSchema),
            v.description(
              'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Email address of the authenticated creator.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customAudiences: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
            ),
          ),
        ),
        defaultUriDisabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Disables public resolution of the default URI of this service.',
            ),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The deletion time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User-provided description of the Service. This field currently has a 512-character limit.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. For a deleted resource, the time after which it will be permamently deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        ingress: v.optional(
          v.pipe(
            v.picklist([
              'INGRESS_TRAFFIC_UNSPECIFIED',
              'INGRESS_TRAFFIC_ALL',
              'INGRESS_TRAFFIC_INTERNAL_ONLY',
              'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
            ]),
            v.description(
              'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
            ),
          ),
        ),
        lastModifier: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Email address of the last authenticated modifier.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        latestCreatedRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        latestReadyRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        launchStage: v.optional(
          v.pipe(
            v.picklist([
              'LAUNCH_STAGE_UNSPECIFIED',
              'UNIMPLEMENTED',
              'PRELAUNCH',
              'EARLY_ACCESS',
              'ALPHA',
              'BETA',
              'GA',
              'DEPRECATED',
            ]),
            v.description(
              'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
            ),
          ),
        ),
        observedGeneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reconciling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        scaling: v.optional(
          v.pipe(
            GoogleCloudRunV2ServiceScalingSchema,
            v.description('Optional. Specifies service-level scaling settings'),
          ),
        ),
        template: v.optional(
          v.pipe(
            GoogleCloudRunV2RevisionTemplateSchema,
            v.description('Required. The template used to create revisions for this Service.'),
          ),
        ),
        terminalCondition: v.optional(
          v.pipe(
            GoogleCloudRunV2ConditionSchema,
            v.description(
              'Output only. The Condition of this Service, containing its readiness status, and detailed error information in case it did not reach a serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        traffic: v.optional(
          v.pipe(
            v.array(GoogleCloudRunV2TrafficTargetSchema),
            v.description(
              'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
            ),
          ),
        ),
        trafficStatuses: v.optional(
          v.pipe(
            v.array(GoogleCloudRunV2TrafficTargetStatusSchema),
            v.description(
              'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last-modified time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The main URI in which this Service is serving traffic.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameOperations: t.procedure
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
  postV2NameCancel: t.procedure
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
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the request should be validated without actually cancelling any resources.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameRun: t.procedure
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
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            ),
          ),
        ),
        overrides: v.optional(
          v.pipe(
            GoogleCloudRunV2OverridesSchema,
            v.description(
              'Overrides specification for a given execution of a job. If provided, overrides will be applied to update the execution or task spec.',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the request should be validated without actually deleting any resources.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameWait: t.procedure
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
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentExecutions: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudRunV2ListExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentJobs: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudRunV2ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentJobs: t.procedure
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
        jobId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
            ),
          ),
        ),
        binaryAuthorization: v.optional(
          v.pipe(
            GoogleCloudRunV2BinaryAuthorizationSchema,
            v.description('Settings for the Binary Authorization feature.'),
          ),
        ),
        client: v.optional(
          v.pipe(v.string(), v.description('Arbitrary identifier for the API client.')),
        ),
        clientVersion: v.optional(
          v.pipe(v.string(), v.description('Arbitrary version identifier for the API client.')),
        ),
        conditions: v.optional(
          v.pipe(
            v.array(GoogleCloudRunV2ConditionSchema),
            v.description(
              'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Email address of the authenticated creator.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The deletion time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        executionCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Number of executions created for this job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. For a deleted resource, the time after which it will be permamently deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A number that monotonically increases every time the user modifies the desired state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
            ),
          ),
        ),
        lastModifier: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Email address of the last authenticated modifier.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        latestCreatedExecution: v.optional(
          v.pipe(
            GoogleCloudRunV2ExecutionReferenceSchema,
            v.description('Output only. Name of the last created execution.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        launchStage: v.optional(
          v.pipe(
            v.picklist([
              'LAUNCH_STAGE_UNSPECIFIED',
              'UNIMPLEMENTED',
              'PRELAUNCH',
              'EARLY_ACCESS',
              'ALPHA',
              'BETA',
              'GA',
              'DEPRECATED',
            ]),
            v.description(
              'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
            ),
          ),
        ),
        observedGeneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reconciling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        template: v.optional(
          v.pipe(
            GoogleCloudRunV2ExecutionTemplateSchema,
            v.description('Required. The template used to create executions for this Job.'),
          ),
        ),
        terminalCondition: v.optional(
          v.pipe(
            GoogleCloudRunV2ConditionSchema,
            v.description(
              'Output only. The Condition of this Job, containing its readiness status, and detailed error information in case it did not reach the desired state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last-modified time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentRevisions: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudRunV2ListRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentServices: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudRunV2ListServicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentServices: t.procedure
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
        serviceId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
            ),
          ),
        ),
        binaryAuthorization: v.optional(
          v.pipe(
            GoogleCloudRunV2BinaryAuthorizationSchema,
            v.description('Settings for the Binary Authorization feature.'),
          ),
        ),
        client: v.optional(
          v.pipe(v.string(), v.description('Arbitrary identifier for the API client.')),
        ),
        clientVersion: v.optional(
          v.pipe(v.string(), v.description('Arbitrary version identifier for the API client.')),
        ),
        conditions: v.optional(
          v.pipe(
            v.array(GoogleCloudRunV2ConditionSchema),
            v.description(
              'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Email address of the authenticated creator.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customAudiences: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
            ),
          ),
        ),
        defaultUriDisabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Disables public resolution of the default URI of this service.',
            ),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The deletion time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User-provided description of the Service. This field currently has a 512-character limit.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. For a deleted resource, the time after which it will be permamently deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        ingress: v.optional(
          v.pipe(
            v.picklist([
              'INGRESS_TRAFFIC_UNSPECIFIED',
              'INGRESS_TRAFFIC_ALL',
              'INGRESS_TRAFFIC_INTERNAL_ONLY',
              'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
            ]),
            v.description(
              'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
            ),
          ),
        ),
        lastModifier: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Email address of the last authenticated modifier.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        latestCreatedRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        latestReadyRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        launchStage: v.optional(
          v.pipe(
            v.picklist([
              'LAUNCH_STAGE_UNSPECIFIED',
              'UNIMPLEMENTED',
              'PRELAUNCH',
              'EARLY_ACCESS',
              'ALPHA',
              'BETA',
              'GA',
              'DEPRECATED',
            ]),
            v.description(
              'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
            ),
          ),
        ),
        observedGeneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reconciling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        scaling: v.optional(
          v.pipe(
            GoogleCloudRunV2ServiceScalingSchema,
            v.description('Optional. Specifies service-level scaling settings'),
          ),
        ),
        template: v.optional(
          v.pipe(
            GoogleCloudRunV2RevisionTemplateSchema,
            v.description('Required. The template used to create revisions for this Service.'),
          ),
        ),
        terminalCondition: v.optional(
          v.pipe(
            GoogleCloudRunV2ConditionSchema,
            v.description(
              'Output only. The Condition of this Service, containing its readiness status, and detailed error information in case it did not reach a serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        traffic: v.optional(
          v.pipe(
            v.array(GoogleCloudRunV2TrafficTargetSchema),
            v.description(
              'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
            ),
          ),
        ),
        trafficStatuses: v.optional(
          v.pipe(
            v.array(GoogleCloudRunV2TrafficTargetStatusSchema),
            v.description(
              'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last-modified time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The main URI in which this Service is serving traffic.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentTasks: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudRunV2ListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ResourceGetIamPolicy: t.procedure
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
        resource: v.string(),
        'options.requestedPolicyVersion': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceSetIamPolicy: t.procedure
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
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            GoogleIamV1PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceTestIamPermissions: t.procedure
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
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
