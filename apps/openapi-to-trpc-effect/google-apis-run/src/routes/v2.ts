import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .output(Schema.toStandardSchemaV1(GoogleCloudRunV2RevisionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
          validateOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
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
          allowMissing: Schema.optionalKey(Schema.Boolean),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
            }),
          ),
          binaryAuthorization: Schema.optionalKey(
            GoogleCloudRunV2BinaryAuthorizationSchema.annotate({
              description: 'Settings for the Binary Authorization feature.',
            }),
          ),
          client: Schema.optionalKey(
            Schema.String.annotate({ description: 'Arbitrary identifier for the API client.' }),
          ),
          clientVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Arbitrary version identifier for the API client.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
              description:
                'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The creation time.',
              readOnly: true,
            }),
          ),
          creator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Email address of the authenticated creator.',
              readOnly: true,
            }),
          ),
          customAudiences: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
            }),
          ),
          defaultUriDisabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Disables public resolution of the default URI of this service.',
            }),
          ),
          deleteTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The deletion time.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User-provided description of the Service. This field currently has a 512-character limit.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
              readOnly: true,
            }),
          ),
          expireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. For a deleted resource, the time after which it will be permamently deleted.',
              readOnly: true,
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
              readOnly: true,
            }),
          ),
          ingress: Schema.optionalKey(
            Schema.Literals([
              'INGRESS_TRAFFIC_UNSPECIFIED',
              'INGRESS_TRAFFIC_ALL',
              'INGRESS_TRAFFIC_INTERNAL_ONLY',
              'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
            ]).annotate({
              description:
                'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
            }),
          ),
          lastModifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Email address of the last authenticated modifier.',
              readOnly: true,
            }),
          ),
          latestCreatedRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          latestReadyRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          launchStage: Schema.optionalKey(
            Schema.Literals([
              'LAUNCH_STAGE_UNSPECIFIED',
              'UNIMPLEMENTED',
              'PRELAUNCH',
              'EARLY_ACCESS',
              'ALPHA',
              'BETA',
              'GA',
              'DEPRECATED',
            ]).annotate({
              description:
                'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
            }),
          ),
          observedGeneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
              readOnly: true,
            }),
          ),
          reconciling: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
              readOnly: true,
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Reserved for future use.',
              readOnly: true,
            }),
          ),
          scaling: Schema.optionalKey(
            GoogleCloudRunV2ServiceScalingSchema.annotate({
              description: 'Optional. Specifies service-level scaling settings',
            }),
          ),
          template: Schema.optionalKey(
            GoogleCloudRunV2RevisionTemplateSchema.annotate({
              description: 'Required. The template used to create revisions for this Service.',
            }),
          ),
          terminalCondition: Schema.optionalKey(
            GoogleCloudRunV2ConditionSchema.annotate({
              description:
                'Output only. The Condition of this Service, containing its readiness status, and detailed error information in case it did not reach a serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          traffic: Schema.optionalKey(
            Schema.Array(GoogleCloudRunV2TrafficTargetSchema).annotate({
              description:
                'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
            }),
          ),
          trafficStatuses: Schema.optionalKey(
            Schema.Array(GoogleCloudRunV2TrafficTargetStatusSchema).annotate({
              description:
                'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The last-modified time.',
              readOnly: true,
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The main URI in which this Service is serving traffic.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameOperations: t.procedure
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
  postV2NameCancel: t.procedure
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
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
            }),
          ),
          validateOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that the request should be validated without actually cancelling any resources.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameRun: t.procedure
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
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
            }),
          ),
          overrides: Schema.optionalKey(
            GoogleCloudRunV2OverridesSchema.annotate({
              description:
                'Overrides specification for a given execution of a job. If provided, overrides will be applied to update the execution or task spec.',
            }),
          ),
          validateOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that the request should be validated without actually deleting any resources.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameWait: t.procedure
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
          timeout: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentExecutions: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudRunV2ListExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentJobs: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudRunV2ListJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentJobs: t.procedure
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
          jobId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
            }),
          ),
          binaryAuthorization: Schema.optionalKey(
            GoogleCloudRunV2BinaryAuthorizationSchema.annotate({
              description: 'Settings for the Binary Authorization feature.',
            }),
          ),
          client: Schema.optionalKey(
            Schema.String.annotate({ description: 'Arbitrary identifier for the API client.' }),
          ),
          clientVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Arbitrary version identifier for the API client.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
              description:
                'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The creation time.',
              readOnly: true,
            }),
          ),
          creator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Email address of the authenticated creator.',
              readOnly: true,
            }),
          ),
          deleteTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The deletion time.',
              readOnly: true,
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
              readOnly: true,
            }),
          ),
          executionCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. Number of executions created for this job.',
              readOnly: true,
            }),
          ),
          expireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. For a deleted resource, the time after which it will be permamently deleted.',
              readOnly: true,
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A number that monotonically increases every time the user modifies the desired state.',
              readOnly: true,
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
            }),
          ),
          lastModifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Email address of the last authenticated modifier.',
              readOnly: true,
            }),
          ),
          latestCreatedExecution: Schema.optionalKey(
            GoogleCloudRunV2ExecutionReferenceSchema.annotate({
              description: 'Output only. Name of the last created execution.',
              readOnly: true,
            }),
          ),
          launchStage: Schema.optionalKey(
            Schema.Literals([
              'LAUNCH_STAGE_UNSPECIFIED',
              'UNIMPLEMENTED',
              'PRELAUNCH',
              'EARLY_ACCESS',
              'ALPHA',
              'BETA',
              'GA',
              'DEPRECATED',
            ]).annotate({
              description:
                'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
            }),
          ),
          observedGeneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          reconciling: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
              readOnly: true,
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Reserved for future use.',
              readOnly: true,
            }),
          ),
          template: Schema.optionalKey(
            GoogleCloudRunV2ExecutionTemplateSchema.annotate({
              description: 'Required. The template used to create executions for this Job.',
            }),
          ),
          terminalCondition: Schema.optionalKey(
            GoogleCloudRunV2ConditionSchema.annotate({
              description:
                'Output only. The Condition of this Job, containing its readiness status, and detailed error information in case it did not reach the desired state.',
              readOnly: true,
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The last-modified time.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentRevisions: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudRunV2ListRevisionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentServices: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudRunV2ListServicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentServices: t.procedure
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
          serviceId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
            }),
          ),
          binaryAuthorization: Schema.optionalKey(
            GoogleCloudRunV2BinaryAuthorizationSchema.annotate({
              description: 'Settings for the Binary Authorization feature.',
            }),
          ),
          client: Schema.optionalKey(
            Schema.String.annotate({ description: 'Arbitrary identifier for the API client.' }),
          ),
          clientVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Arbitrary version identifier for the API client.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
              description:
                'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The creation time.',
              readOnly: true,
            }),
          ),
          creator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Email address of the authenticated creator.',
              readOnly: true,
            }),
          ),
          customAudiences: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
            }),
          ),
          defaultUriDisabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Disables public resolution of the default URI of this service.',
            }),
          ),
          deleteTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The deletion time.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User-provided description of the Service. This field currently has a 512-character limit.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
              readOnly: true,
            }),
          ),
          expireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. For a deleted resource, the time after which it will be permamently deleted.',
              readOnly: true,
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
              readOnly: true,
            }),
          ),
          ingress: Schema.optionalKey(
            Schema.Literals([
              'INGRESS_TRAFFIC_UNSPECIFIED',
              'INGRESS_TRAFFIC_ALL',
              'INGRESS_TRAFFIC_INTERNAL_ONLY',
              'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
            ]).annotate({
              description:
                'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
            }),
          ),
          lastModifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Email address of the last authenticated modifier.',
              readOnly: true,
            }),
          ),
          latestCreatedRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          latestReadyRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          launchStage: Schema.optionalKey(
            Schema.Literals([
              'LAUNCH_STAGE_UNSPECIFIED',
              'UNIMPLEMENTED',
              'PRELAUNCH',
              'EARLY_ACCESS',
              'ALPHA',
              'BETA',
              'GA',
              'DEPRECATED',
            ]).annotate({
              description:
                'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
            }),
          ),
          observedGeneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
              readOnly: true,
            }),
          ),
          reconciling: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
              readOnly: true,
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Reserved for future use.',
              readOnly: true,
            }),
          ),
          scaling: Schema.optionalKey(
            GoogleCloudRunV2ServiceScalingSchema.annotate({
              description: 'Optional. Specifies service-level scaling settings',
            }),
          ),
          template: Schema.optionalKey(
            GoogleCloudRunV2RevisionTemplateSchema.annotate({
              description: 'Required. The template used to create revisions for this Service.',
            }),
          ),
          terminalCondition: Schema.optionalKey(
            GoogleCloudRunV2ConditionSchema.annotate({
              description:
                'Output only. The Condition of this Service, containing its readiness status, and detailed error information in case it did not reach a serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          traffic: Schema.optionalKey(
            Schema.Array(GoogleCloudRunV2TrafficTargetSchema).annotate({
              description:
                'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
            }),
          ),
          trafficStatuses: Schema.optionalKey(
            Schema.Array(GoogleCloudRunV2TrafficTargetStatusSchema).annotate({
              description:
                'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
              readOnly: true,
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The last-modified time.',
              readOnly: true,
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The main URI in which this Service is serving traffic.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentTasks: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudRunV2ListTasksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ResourceGetIamPolicy: t.procedure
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
          resource: Schema.String,
          'options.requestedPolicyVersion': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceSetIamPolicy: t.procedure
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
          resource: Schema.String,
          policy: Schema.optionalKey(
            GoogleIamV1PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceTestIamPermissions: t.procedure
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
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
