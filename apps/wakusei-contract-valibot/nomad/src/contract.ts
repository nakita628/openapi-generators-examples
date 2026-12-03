import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ACLPolicyListStubSchema,
  ACLPolicySchema,
  ACLTokenListStubSchema,
  ACLTokenRoleLinkSchema,
  ACLTokenSchema,
  AllocStopResponseSchema,
  AllocationListStubSchema,
  AllocationSchema,
  AutopilotConfigurationSchema,
  CSIPluginListStubSchema,
  CSIPluginSchema,
  CSISnapshotCreateResponseSchema,
  CSISnapshotListResponseSchema,
  CSISnapshotSchema,
  CSIVolumeListExternalResponseSchema,
  CSIVolumeListStubSchema,
  CSIVolumeSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
  DrainSpecSchema,
  EvalOptionsSchema,
  EvaluationSchema,
  FuzzySearchResponseSchema,
  JobACLSchema,
  JobDeregisterResponseSchema,
  JobDispatchResponseSchema,
  JobListStubSchema,
  JobPlanResponseSchema,
  JobRegisterResponseSchema,
  JobScaleStatusResponseSchema,
  JobSchema,
  JobStabilityResponseSchema,
  JobSummarySchema,
  JobValidateResponseSchema,
  JobVersionsResponseSchema,
  JobsParseRequestSchema,
  MetricsSummarySchema,
  NamespaceCapabilitiesSchema,
  NamespaceSchema,
  NodeDrainUpdateResponseSchema,
  NodeEligibilityUpdateResponseSchema,
  NodeListStubSchema,
  NodePurgeResponseSchema,
  NodeSchema,
  OneTimeTokenSchema,
  OperatorHealthReplySchema,
  PeriodicForceResponseSchema,
  PreemptionConfigSchema,
  QuotaLimitSchema,
  QuotaSpecSchema,
  RaftConfigurationSchema,
  ScalingPolicyListStubSchema,
  ScalingPolicySchema,
  SchedulerConfigurationResponseSchema,
  SchedulerSetConfigurationResponseSchema,
  SearchResponseSchema,
  ServiceRegistrationSchema,
  VariableItemsSchema,
  VariableMetadataSchema,
  VariableSchema,
} from './components'

export const contract = {
  postAclBootstrap: oc
    .route({ method: 'POST', path: '/acl/bootstrap', tags: ['ACL'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    )
    .output(ACLTokenSchema),
  getAclPolicies: oc
    .route({ method: 'GET', path: '/acl/policies', tags: ['ACL'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(ACLPolicyListStubSchema)),
  getAclPolicyPolicyName: oc
    .route({ method: 'GET', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      v.object({
        policyName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(ACLPolicySchema),
  postAclPolicyPolicyName: oc
    .route({ method: 'POST', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      v.object({
        policyName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Description: v.optional(v.string()),
        JobACL: v.optional(JobACLSchema),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
        Rules: v.optional(v.string()),
      }),
    ),
  deleteAclPolicyPolicyName: oc
    .route({ method: 'DELETE', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      v.object({
        policyName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  getAclToken: oc
    .route({ method: 'GET', path: '/acl/token', tags: ['ACL'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(ACLTokenSchema),
  getAclTokenTokenAccessor: oc
    .route({ method: 'GET', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      v.object({
        tokenAccessor: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(ACLTokenSchema),
  postAclTokenTokenAccessor: oc
    .route({ method: 'POST', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      v.object({
        tokenAccessor: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        AccessorID: v.optional(v.string()),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        CreateTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ExpirationTTL: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ExpirationTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Global: v.optional(v.boolean()),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
        Policies: v.optional(v.array(v.string())),
        Roles: v.optional(v.array(ACLTokenRoleLinkSchema)),
        SecretID: v.optional(v.string()),
        Type: v.optional(v.string()),
      }),
    )
    .output(ACLTokenSchema),
  deleteAclTokenTokenAccessor: oc
    .route({ method: 'DELETE', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      v.object({
        tokenAccessor: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  postAclTokenOnetime: oc
    .route({ method: 'POST', path: '/acl/token/onetime', tags: ['ACL'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    )
    .output(OneTimeTokenSchema),
  postAclTokenOnetimeExchange: oc
    .route({ method: 'POST', path: '/acl/token/onetime/exchange', tags: ['ACL'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        OneTimeSecretID: v.optional(v.string()),
      }),
    )
    .output(ACLTokenSchema),
  getAclTokens: oc
    .route({ method: 'GET', path: '/acl/tokens', tags: ['ACL'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(ACLTokenListStubSchema)),
  getAllocationAllocID: oc
    .route({ method: 'GET', path: '/allocation/{allocID}', tags: ['Allocations'] })
    .input(
      v.object({
        allocID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(AllocationSchema),
  getAllocationAllocIDServices: oc
    .route({ method: 'GET', path: '/allocation/{allocID}/services', tags: ['Allocations'] })
    .input(
      v.object({
        allocID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(ServiceRegistrationSchema)),
  postAllocationAllocIDStop: oc
    .route({ method: 'POST', path: '/allocation/{allocID}/stop', tags: ['Allocations'] })
    .input(
      v.object({
        allocID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        no_shutdown_delay: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(AllocStopResponseSchema),
  getAllocations: oc
    .route({ method: 'GET', path: '/allocations', tags: ['Allocations'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        resources: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        task_states: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(AllocationListStubSchema)),
  getDeploymentDeploymentID: oc
    .route({ method: 'GET', path: '/deployment/{deploymentID}', tags: ['Deployments'] })
    .input(
      v.object({
        deploymentID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(DeploymentSchema),
  postDeploymentAllocationHealthDeploymentID: oc
    .route({
      method: 'POST',
      path: '/deployment/allocation-health/{deploymentID}',
      tags: ['Deployments'],
    })
    .input(
      v.object({
        deploymentID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        DeploymentID: v.optional(v.string()),
        HealthyAllocationIDs: v.optional(v.array(v.string())),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        UnhealthyAllocationIDs: v.optional(v.array(v.string())),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  getDeploymentAllocationsDeploymentID: oc
    .route({ method: 'GET', path: '/deployment/allocations/{deploymentID}', tags: ['Deployments'] })
    .input(
      v.object({
        deploymentID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(AllocationListStubSchema)),
  postDeploymentFailDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/fail/{deploymentID}', tags: ['Deployments'] })
    .input(
      v.object({
        deploymentID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentPauseDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/pause/{deploymentID}', tags: ['Deployments'] })
    .input(
      v.object({
        deploymentID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        DeploymentID: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Pause: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentPromoteDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/promote/{deploymentID}', tags: ['Deployments'] })
    .input(
      v.object({
        deploymentID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        All: v.optional(v.boolean()),
        DeploymentID: v.optional(v.string()),
        Groups: v.optional(v.array(v.string())),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentUnblockDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/unblock/{deploymentID}', tags: ['Deployments'] })
    .input(
      v.object({
        deploymentID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        DeploymentID: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  getDeployments: oc
    .route({ method: 'GET', path: '/deployments', tags: ['Deployments'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(DeploymentSchema)),
  getEvaluationEvalID: oc
    .route({ method: 'GET', path: '/evaluation/{evalID}', tags: ['Evaluations'] })
    .input(
      v.object({
        evalID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(EvaluationSchema),
  getEvaluationEvalIDAllocations: oc
    .route({ method: 'GET', path: '/evaluation/{evalID}/allocations', tags: ['Evaluations'] })
    .input(
      v.object({
        evalID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(AllocationListStubSchema)),
  getEvaluations: oc
    .route({ method: 'GET', path: '/evaluations', tags: ['Evaluations'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(EvaluationSchema)),
  getJobJobName: oc
    .route({ method: 'GET', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(JobSchema),
  postJobJobName: oc
    .route({ method: 'POST', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        EnforceIndex: v.optional(v.boolean()),
        EvalPriority: v.optional(v.pipe(v.number(), v.integer())),
        Job: v.optional(JobSchema),
        JobModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Namespace: v.optional(v.string()),
        PolicyOverride: v.optional(v.boolean()),
        PreserveCounts: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobRegisterResponseSchema),
  deleteJobJobName: oc
    .route({ method: 'DELETE', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        purge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        global: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(JobDeregisterResponseSchema),
  getJobJobNameAllocations: oc
    .route({ method: 'GET', path: '/job/{jobName}/allocations', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(AllocationListStubSchema)),
  getJobJobNameDeployment: oc
    .route({ method: 'GET', path: '/job/{jobName}/deployment', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(DeploymentSchema),
  getJobJobNameDeployments: oc
    .route({ method: 'GET', path: '/job/{jobName}/deployments', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        all: v.optional(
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
    .output(v.array(DeploymentSchema)),
  postJobJobNameDispatch: oc
    .route({ method: 'POST', path: '/job/{jobName}/dispatch', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        JobID: v.optional(v.string()),
        Meta: v.optional(v.record(v.string(), v.string())),
        Payload: v.optional(v.string()),
      }),
    )
    .output(JobDispatchResponseSchema),
  postJobJobNameEvaluate: oc
    .route({ method: 'POST', path: '/job/{jobName}/evaluate', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        EvalOptions: v.optional(EvalOptionsSchema),
        JobID: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobRegisterResponseSchema),
  getJobJobNameEvaluations: oc
    .route({ method: 'GET', path: '/job/{jobName}/evaluations', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(EvaluationSchema)),
  postJobJobNamePeriodicForce: oc
    .route({ method: 'POST', path: '/job/{jobName}/periodic/force', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    )
    .output(PeriodicForceResponseSchema),
  postJobJobNamePlan: oc
    .route({ method: 'POST', path: '/job/{jobName}/plan', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Diff: v.optional(v.boolean()),
        Job: v.optional(JobSchema),
        Namespace: v.optional(v.string()),
        PolicyOverride: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobPlanResponseSchema),
  postJobJobNameRevert: oc
    .route({ method: 'POST', path: '/job/{jobName}/revert', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        ConsulToken: v.optional(v.string()),
        EnforcePriorVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        JobID: v.optional(v.string()),
        JobVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        VaultToken: v.optional(v.string()),
      }),
    )
    .output(JobRegisterResponseSchema),
  getJobJobNameScale: oc
    .route({ method: 'GET', path: '/job/{jobName}/scale', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(JobScaleStatusResponseSchema),
  postJobJobNameScale: oc
    .route({ method: 'POST', path: '/job/{jobName}/scale', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Count: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Error: v.optional(v.boolean()),
        Message: v.optional(v.string()),
        Meta: v.optional(v.record(v.string(), v.any())),
        Namespace: v.optional(v.string()),
        PolicyOverride: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Target: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .output(JobRegisterResponseSchema),
  postJobJobNameStable: oc
    .route({ method: 'POST', path: '/job/{jobName}/stable', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        JobID: v.optional(v.string()),
        JobVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Stable: v.optional(v.boolean()),
      }),
    )
    .output(JobStabilityResponseSchema),
  getJobJobNameSummary: oc
    .route({ method: 'GET', path: '/job/{jobName}/summary', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(JobSummarySchema),
  getJobJobNameVersions: oc
    .route({ method: 'GET', path: '/job/{jobName}/versions', tags: ['Jobs'] })
    .input(
      v.object({
        jobName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        diffs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(JobVersionsResponseSchema),
  getJobs: oc
    .route({ method: 'GET', path: '/jobs', tags: ['Jobs'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(JobListStubSchema)),
  postJobs: oc
    .route({ method: 'POST', path: '/jobs', tags: ['Jobs'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        EnforceIndex: v.optional(v.boolean()),
        EvalPriority: v.optional(v.pipe(v.number(), v.integer())),
        Job: v.optional(JobSchema),
        JobModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Namespace: v.optional(v.string()),
        PolicyOverride: v.optional(v.boolean()),
        PreserveCounts: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobRegisterResponseSchema),
  postJobsParse: oc
    .route({ method: 'POST', path: '/jobs/parse', tags: ['Jobs'] })
    .input(JobsParseRequestSchema)
    .output(JobSchema),
  getMetrics: oc
    .route({ method: 'GET', path: '/metrics', tags: ['Metrics'] })
    .input(v.object({ format: v.optional(v.string()) }))
    .output(MetricsSummarySchema),
  postNamespace: oc
    .route({ method: 'POST', path: '/namespace', tags: ['Namespaces'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  getNamespaceNamespaceName: oc
    .route({ method: 'GET', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      v.object({
        namespaceName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(NamespaceSchema),
  postNamespaceNamespaceName: oc
    .route({ method: 'POST', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      v.object({
        namespaceName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Capabilities: v.optional(NamespaceCapabilitiesSchema),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Description: v.optional(v.string()),
        Meta: v.optional(v.record(v.string(), v.string())),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
        Quota: v.optional(v.string()),
      }),
    ),
  deleteNamespaceNamespaceName: oc
    .route({ method: 'DELETE', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      v.object({
        namespaceName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  getNamespaces: oc
    .route({ method: 'GET', path: '/namespaces', tags: ['Namespaces'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(NamespaceSchema)),
  getNodeNodeId: oc
    .route({ method: 'GET', path: '/node/{nodeId}', tags: ['Nodes'] })
    .input(
      v.object({
        nodeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(NodeSchema),
  getNodeNodeIdAllocations: oc
    .route({ method: 'GET', path: '/node/{nodeId}/allocations', tags: ['Nodes'] })
    .input(
      v.object({
        nodeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(AllocationListStubSchema)),
  postNodeNodeIdDrain: oc
    .route({ method: 'POST', path: '/node/{nodeId}/drain', tags: ['Nodes'] })
    .input(
      v.object({
        nodeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        DrainSpec: v.optional(DrainSpecSchema),
        MarkEligible: v.optional(v.boolean()),
        Meta: v.optional(v.record(v.string(), v.string())),
        NodeID: v.optional(v.string()),
      }),
    )
    .output(NodeDrainUpdateResponseSchema),
  postNodeNodeIdEligibility: oc
    .route({ method: 'POST', path: '/node/{nodeId}/eligibility', tags: ['Nodes'] })
    .input(
      v.object({
        nodeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        Eligibility: v.optional(v.string()),
        NodeID: v.optional(v.string()),
      }),
    )
    .output(NodeEligibilityUpdateResponseSchema),
  postNodeNodeIdPurge: oc
    .route({ method: 'POST', path: '/node/{nodeId}/purge', tags: ['Nodes'] })
    .input(
      v.object({
        nodeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(NodePurgeResponseSchema),
  getNodes: oc
    .route({ method: 'GET', path: '/nodes', tags: ['Nodes'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        resources: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(NodeListStubSchema)),
  getOperatorAutopilotConfiguration: oc
    .route({ method: 'GET', path: '/operator/autopilot/configuration', tags: ['Operator'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(AutopilotConfigurationSchema),
  putOperatorAutopilotConfiguration: oc
    .route({ method: 'PUT', path: '/operator/autopilot/configuration', tags: ['Operator'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        CleanupDeadServers: v.optional(v.boolean()),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        DisableUpgradeMigration: v.optional(v.boolean()),
        EnableCustomUpgrades: v.optional(v.boolean()),
        EnableRedundancyZones: v.optional(v.boolean()),
        LastContactThreshold: v.optional(v.string()),
        MaxTrailingLogs: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        MinQuorum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        ServerStabilizationTime: v.optional(v.string()),
      }),
    )
    .output(v.boolean()),
  getOperatorAutopilotHealth: oc
    .route({ method: 'GET', path: '/operator/autopilot/health', tags: ['Operator'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(OperatorHealthReplySchema),
  getOperatorRaftConfiguration: oc
    .route({ method: 'GET', path: '/operator/raft/configuration', tags: ['Operator'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(RaftConfigurationSchema),
  deleteOperatorRaftPeer: oc
    .route({ method: 'DELETE', path: '/operator/raft/peer', tags: ['Operator'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  getOperatorSchedulerConfiguration: oc
    .route({ method: 'GET', path: '/operator/scheduler/configuration', tags: ['Operator'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(SchedulerConfigurationResponseSchema),
  postOperatorSchedulerConfiguration: oc
    .route({ method: 'POST', path: '/operator/scheduler/configuration', tags: ['Operator'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        MemoryOversubscriptionEnabled: v.optional(v.boolean()),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        PauseEvalBroker: v.optional(v.boolean()),
        PreemptionConfig: v.optional(PreemptionConfigSchema),
        RejectJobRegistration: v.optional(v.boolean()),
        SchedulerAlgorithm: v.optional(v.string()),
      }),
    )
    .output(SchedulerSetConfigurationResponseSchema),
  getPluginCsiPluginID: oc
    .route({ method: 'GET', path: '/plugin/csi/{pluginID}', tags: ['Plugins'] })
    .input(
      v.object({
        pluginID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(CSIPluginSchema)),
  getPlugins: oc
    .route({ method: 'GET', path: '/plugins', tags: ['Plugins'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(CSIPluginListStubSchema)),
  postQuota: oc
    .route({ method: 'POST', path: '/quota', tags: ['Enterprise'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Description: v.optional(v.string()),
        Limits: v.optional(v.array(QuotaLimitSchema)),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
      }),
    ),
  getQuotaSpecName: oc
    .route({ method: 'GET', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      v.object({
        specName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(QuotaSpecSchema),
  postQuotaSpecName: oc
    .route({ method: 'POST', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      v.object({
        specName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Description: v.optional(v.string()),
        Limits: v.optional(v.array(QuotaLimitSchema)),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
      }),
    ),
  deleteQuotaSpecName: oc
    .route({ method: 'DELETE', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      v.object({
        specName: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  getQuotas: oc
    .route({ method: 'GET', path: '/quotas', tags: ['Enterprise'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(v.any())),
  getRegions: oc
    .route({ method: 'GET', path: '/regions', tags: ['Regions'] })
    .output(v.array(v.string())),
  getScalingPolicies: oc
    .route({ method: 'GET', path: '/scaling/policies', tags: ['Scaling'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(ScalingPolicyListStubSchema)),
  getScalingPolicyPolicyID: oc
    .route({ method: 'GET', path: '/scaling/policy/{policyID}', tags: ['Scaling'] })
    .input(
      v.object({
        policyID: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(ScalingPolicySchema),
  postSearch: oc
    .route({ method: 'POST', path: '/search', tags: ['Search'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        AllowStale: v.optional(v.boolean()),
        AuthToken: v.optional(v.string()),
        Context: v.optional(v.string()),
        Filter: v.optional(v.string()),
        Headers: v.optional(v.record(v.string(), v.string())),
        Namespace: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Params: v.optional(v.record(v.string(), v.string())),
        PerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        Prefix: v.optional(v.string()),
        Region: v.optional(v.string()),
        Reverse: v.optional(v.boolean()),
        WaitIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        WaitTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(SearchResponseSchema),
  postSearchFuzzy: oc
    .route({ method: 'POST', path: '/search/fuzzy', tags: ['Search'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        AllowStale: v.optional(v.boolean()),
        AuthToken: v.optional(v.string()),
        Context: v.optional(v.string()),
        Filter: v.optional(v.string()),
        Headers: v.optional(v.record(v.string(), v.string())),
        Namespace: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Params: v.optional(v.record(v.string(), v.string())),
        PerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        Prefix: v.optional(v.string()),
        Region: v.optional(v.string()),
        Reverse: v.optional(v.boolean()),
        Text: v.optional(v.string()),
        WaitIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        WaitTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(FuzzySearchResponseSchema),
  getStatusLeader: oc
    .route({ method: 'GET', path: '/status/leader', tags: ['Status'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.string()),
  getStatusPeers: oc
    .route({ method: 'GET', path: '/status/peers', tags: ['Status'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(v.string())),
  putSystemGc: oc
    .route({ method: 'PUT', path: '/system/gc', tags: ['System'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  putSystemReconcileSummaries: oc
    .route({ method: 'PUT', path: '/system/reconcile/summaries', tags: ['System'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
      }),
    ),
  postValidateJob: oc
    .route({ method: 'POST', path: '/validate/job', tags: ['Jobs'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Job: v.optional(JobSchema),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobValidateResponseSchema),
  getVarPath: oc
    .route({ method: 'GET', path: '/var/{path}', tags: ['Variables'] })
    .input(
      v.object({
        path: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(VariableSchema),
  postVarPath: oc
    .route({ method: 'POST', path: '/var/{path}', tags: ['Variables'] })
    .input(
      v.object({
        path: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        cas: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        CreateTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Items: v.optional(VariableItemsSchema),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        ModifyTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Namespace: v.optional(v.string()),
        Path: v.optional(v.string()),
      }),
    )
    .output(VariableSchema),
  putVarPath: oc
    .route({ method: 'PUT', path: '/var/{path}', tags: ['Variables'] })
    .input(
      v.object({
        path: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        cas: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        CreateTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Items: v.optional(VariableItemsSchema),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        ModifyTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Namespace: v.optional(v.string()),
        Path: v.optional(v.string()),
      }),
    )
    .output(VariableSchema),
  deleteVarPath: oc.route({ method: 'DELETE', path: '/var/{path}', tags: ['Variables'] }).input(
    v.object({
      path: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      cas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      CreateTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Items: v.optional(VariableItemsSchema),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      ModifyTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Namespace: v.optional(v.string()),
      Path: v.optional(v.string()),
    }),
  ),
  getVars: oc
    .route({ method: 'GET', path: '/vars', tags: ['Variables'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(v.array(VariableMetadataSchema)),
  getVolumeCsiVolumeId: oc
    .route({ method: 'GET', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      v.object({
        volumeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
      }),
    )
    .output(CSIVolumeSchema),
  postVolumeCsiVolumeId: oc
    .route({ method: 'POST', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      v.object({
        volumeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Volumes: v.optional(v.array(CSIVolumeSchema)),
      }),
    ),
  deleteVolumeCsiVolumeId: oc
    .route({ method: 'DELETE', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      v.object({
        volumeId: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    ),
  postVolumeCsiVolumeIdAction: oc
    .route({ method: 'POST', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
    .input(
      v.object({
        volumeId: v.string(),
        action: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Volumes: v.optional(v.array(CSIVolumeSchema)),
      }),
    ),
  deleteVolumeCsiVolumeIdAction: oc
    .route({ method: 'DELETE', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
    .input(
      v.object({
        volumeId: v.string(),
        action: v.string(),
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        node: v.optional(v.string()),
      }),
    ),
  getVolumes: oc
    .route({ method: 'GET', path: '/volumes', tags: ['Volumes'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        node_id: v.optional(v.string()),
        plugin_id: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(v.array(CSIVolumeListStubSchema)),
  postVolumes: oc
    .route({ method: 'POST', path: '/volumes', tags: ['Volumes'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Volumes: v.optional(v.array(CSIVolumeSchema)),
      }),
    ),
  getVolumesExternal: oc
    .route({ method: 'GET', path: '/volumes/external', tags: ['Volumes'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        plugin_id: v.optional(v.string()),
      }),
    )
    .output(CSIVolumeListExternalResponseSchema),
  getVolumesSnapshot: oc
    .route({ method: 'GET', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_token: v.optional(v.string()),
        plugin_id: v.optional(v.string()),
      }),
    )
    .output(CSISnapshotListResponseSchema),
  postVolumesSnapshot: oc
    .route({ method: 'POST', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Snapshots: v.optional(v.array(CSISnapshotSchema)),
      }),
    )
    .output(CSISnapshotCreateResponseSchema),
  deleteVolumesSnapshot: oc
    .route({ method: 'DELETE', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        plugin_id: v.optional(v.string()),
        snapshot_id: v.optional(v.string()),
      }),
    ),
}
