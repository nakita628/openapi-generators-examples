import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    )
    .output(ACLTokenSchema),
  getAclPolicies: oc
    .route({ method: 'GET', path: '/acl/policies', tags: ['ACL'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(ACLPolicyListStubSchema).array()),
  getAclPolicyPolicyName: oc
    .route({ method: 'GET', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      type({
        policyName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(ACLPolicySchema),
  postAclPolicyPolicyName: oc
    .route({ method: 'POST', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      type({
        policyName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Description?': type('string'),
        'JobACL?': JobACLSchema,
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Name?': type('string'),
        'Rules?': type('string'),
      }),
    ),
  deleteAclPolicyPolicyName: oc
    .route({ method: 'DELETE', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      type({
        policyName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  getAclToken: oc
    .route({ method: 'GET', path: '/acl/token', tags: ['ACL'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(ACLTokenSchema),
  getAclTokenTokenAccessor: oc
    .route({ method: 'GET', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      type({
        tokenAccessor: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(ACLTokenSchema),
  postAclTokenTokenAccessor: oc
    .route({ method: 'POST', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      type({
        tokenAccessor: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'AccessorID?': type('string'),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'CreateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ExpirationTTL?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ExpirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Global?': type('boolean'),
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Name?': type('string'),
        'Policies?': type('string[]'),
        'Roles?': type(ACLTokenRoleLinkSchema).array(),
        'SecretID?': type('string'),
        'Type?': type('string'),
      }),
    )
    .output(ACLTokenSchema),
  deleteAclTokenTokenAccessor: oc
    .route({ method: 'DELETE', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      type({
        tokenAccessor: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  postAclTokenOnetime: oc
    .route({ method: 'POST', path: '/acl/token/onetime', tags: ['ACL'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    )
    .output(OneTimeTokenSchema),
  postAclTokenOnetimeExchange: oc
    .route({ method: 'POST', path: '/acl/token/onetime/exchange', tags: ['ACL'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'OneTimeSecretID?': type('string'),
      }),
    )
    .output(ACLTokenSchema),
  getAclTokens: oc
    .route({ method: 'GET', path: '/acl/tokens', tags: ['ACL'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(ACLTokenListStubSchema).array()),
  getAllocationAllocID: oc
    .route({ method: 'GET', path: '/allocation/{allocID}', tags: ['Allocations'] })
    .input(
      type({
        allocID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(AllocationSchema),
  getAllocationAllocIDServices: oc
    .route({ method: 'GET', path: '/allocation/{allocID}/services', tags: ['Allocations'] })
    .input(
      type({
        allocID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(ServiceRegistrationSchema).array()),
  postAllocationAllocIDStop: oc
    .route({ method: 'POST', path: '/allocation/{allocID}/stop', tags: ['Allocations'] })
    .input(
      type({
        allocID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'no_shutdown_delay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AllocStopResponseSchema),
  getAllocations: oc
    .route({ method: 'GET', path: '/allocations', tags: ['Allocations'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'resources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'task_states?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(AllocationListStubSchema).array()),
  getDeploymentDeploymentID: oc
    .route({ method: 'GET', path: '/deployment/{deploymentID}', tags: ['Deployments'] })
    .input(
      type({
        deploymentID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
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
      type({
        deploymentID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'DeploymentID?': type('string'),
        'HealthyAllocationIDs?': type('string[]'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'UnhealthyAllocationIDs?': type('string[]'),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  getDeploymentAllocationsDeploymentID: oc
    .route({ method: 'GET', path: '/deployment/allocations/{deploymentID}', tags: ['Deployments'] })
    .input(
      type({
        deploymentID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(AllocationListStubSchema).array()),
  postDeploymentFailDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/fail/{deploymentID}', tags: ['Deployments'] })
    .input(
      type({
        deploymentID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentPauseDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/pause/{deploymentID}', tags: ['Deployments'] })
    .input(
      type({
        deploymentID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'DeploymentID?': type('string'),
        'Namespace?': type('string'),
        'Pause?': type('boolean'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentPromoteDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/promote/{deploymentID}', tags: ['Deployments'] })
    .input(
      type({
        deploymentID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'All?': type('boolean'),
        'DeploymentID?': type('string'),
        'Groups?': type('string[]'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentUnblockDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/unblock/{deploymentID}', tags: ['Deployments'] })
    .input(
      type({
        deploymentID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'DeploymentID?': type('string'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  getDeployments: oc
    .route({ method: 'GET', path: '/deployments', tags: ['Deployments'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(DeploymentSchema).array()),
  getEvaluationEvalID: oc
    .route({ method: 'GET', path: '/evaluation/{evalID}', tags: ['Evaluations'] })
    .input(
      type({
        evalID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(EvaluationSchema),
  getEvaluationEvalIDAllocations: oc
    .route({ method: 'GET', path: '/evaluation/{evalID}/allocations', tags: ['Evaluations'] })
    .input(
      type({
        evalID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(AllocationListStubSchema).array()),
  getEvaluations: oc
    .route({ method: 'GET', path: '/evaluations', tags: ['Evaluations'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(EvaluationSchema).array()),
  getJobJobName: oc
    .route({ method: 'GET', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(JobSchema),
  postJobJobName: oc
    .route({ method: 'POST', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'EnforceIndex?': type('boolean'),
        'EvalPriority?': type('number.integer'),
        'Job?': JobSchema,
        'JobModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Namespace?': type('string'),
        'PolicyOverride?': type('boolean'),
        'PreserveCounts?': type('boolean'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(JobRegisterResponseSchema),
  deleteJobJobName: oc
    .route({ method: 'DELETE', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'purge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(JobDeregisterResponseSchema),
  getJobJobNameAllocations: oc
    .route({ method: 'GET', path: '/job/{jobName}/allocations', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(AllocationListStubSchema).array()),
  getJobJobNameDeployment: oc
    .route({ method: 'GET', path: '/job/{jobName}/deployment', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(DeploymentSchema),
  getJobJobNameDeployments: oc
    .route({ method: 'GET', path: '/job/{jobName}/deployments', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'all?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(DeploymentSchema).array()),
  postJobJobNameDispatch: oc
    .route({ method: 'POST', path: '/job/{jobName}/dispatch', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'JobID?': type('string'),
        'Meta?': type({ '[string]': 'string' }),
        'Payload?': type('string'),
      }),
    )
    .output(JobDispatchResponseSchema),
  postJobJobNameEvaluate: oc
    .route({ method: 'POST', path: '/job/{jobName}/evaluate', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'EvalOptions?': EvalOptionsSchema,
        'JobID?': type('string'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(JobRegisterResponseSchema),
  getJobJobNameEvaluations: oc
    .route({ method: 'GET', path: '/job/{jobName}/evaluations', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(EvaluationSchema).array()),
  postJobJobNamePeriodicForce: oc
    .route({ method: 'POST', path: '/job/{jobName}/periodic/force', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    )
    .output(PeriodicForceResponseSchema),
  postJobJobNamePlan: oc
    .route({ method: 'POST', path: '/job/{jobName}/plan', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Diff?': type('boolean'),
        'Job?': JobSchema,
        'Namespace?': type('string'),
        'PolicyOverride?': type('boolean'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(JobPlanResponseSchema),
  postJobJobNameRevert: oc
    .route({ method: 'POST', path: '/job/{jobName}/revert', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'ConsulToken?': type('string'),
        'EnforcePriorVersion?': type(
          'number.integer >= 0 & number.integer <= 18446744073709552000',
        ),
        'JobID?': type('string'),
        'JobVersion?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'VaultToken?': type('string'),
      }),
    )
    .output(JobRegisterResponseSchema),
  getJobJobNameScale: oc
    .route({ method: 'GET', path: '/job/{jobName}/scale', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(JobScaleStatusResponseSchema),
  postJobJobNameScale: oc
    .route({ method: 'POST', path: '/job/{jobName}/scale', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Error?': type('boolean'),
        'Message?': type('string'),
        'Meta?': type({ '[string]': 'unknown' }),
        'Namespace?': type('string'),
        'PolicyOverride?': type('boolean'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'Target?': type({ '[string]': 'string' }),
      }),
    )
    .output(JobRegisterResponseSchema),
  postJobJobNameStable: oc
    .route({ method: 'POST', path: '/job/{jobName}/stable', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'JobID?': type('string'),
        'JobVersion?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'Stable?': type('boolean'),
      }),
    )
    .output(JobStabilityResponseSchema),
  getJobJobNameSummary: oc
    .route({ method: 'GET', path: '/job/{jobName}/summary', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(JobSummarySchema),
  getJobJobNameVersions: oc
    .route({ method: 'GET', path: '/job/{jobName}/versions', tags: ['Jobs'] })
    .input(
      type({
        jobName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'diffs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(JobVersionsResponseSchema),
  getJobs: oc
    .route({ method: 'GET', path: '/jobs', tags: ['Jobs'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(JobListStubSchema).array()),
  postJobs: oc
    .route({ method: 'POST', path: '/jobs', tags: ['Jobs'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'EnforceIndex?': type('boolean'),
        'EvalPriority?': type('number.integer'),
        'Job?': JobSchema,
        'JobModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Namespace?': type('string'),
        'PolicyOverride?': type('boolean'),
        'PreserveCounts?': type('boolean'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(JobRegisterResponseSchema),
  postJobsParse: oc
    .route({ method: 'POST', path: '/jobs/parse', tags: ['Jobs'] })
    .input(JobsParseRequestSchema)
    .output(JobSchema),
  getMetrics: oc
    .route({ method: 'GET', path: '/metrics', tags: ['Metrics'] })
    .input(type({ 'format?': type('string') }))
    .output(MetricsSummarySchema),
  postNamespace: oc
    .route({ method: 'POST', path: '/namespace', tags: ['Namespaces'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  getNamespaceNamespaceName: oc
    .route({ method: 'GET', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      type({
        namespaceName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(NamespaceSchema),
  postNamespaceNamespaceName: oc
    .route({ method: 'POST', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      type({
        namespaceName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Capabilities?': NamespaceCapabilitiesSchema,
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Description?': type('string'),
        'Meta?': type({ '[string]': 'string' }),
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Name?': type('string'),
        'Quota?': type('string'),
      }),
    ),
  deleteNamespaceNamespaceName: oc
    .route({ method: 'DELETE', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      type({
        namespaceName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  getNamespaces: oc
    .route({ method: 'GET', path: '/namespaces', tags: ['Namespaces'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(NamespaceSchema).array()),
  getNodeNodeId: oc
    .route({ method: 'GET', path: '/node/{nodeId}', tags: ['Nodes'] })
    .input(
      type({
        nodeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(NodeSchema),
  getNodeNodeIdAllocations: oc
    .route({ method: 'GET', path: '/node/{nodeId}/allocations', tags: ['Nodes'] })
    .input(
      type({
        nodeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(AllocationListStubSchema).array()),
  postNodeNodeIdDrain: oc
    .route({ method: 'POST', path: '/node/{nodeId}/drain', tags: ['Nodes'] })
    .input(
      type({
        nodeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'DrainSpec?': DrainSpecSchema,
        'MarkEligible?': type('boolean'),
        'Meta?': type({ '[string]': 'string' }),
        'NodeID?': type('string'),
      }),
    )
    .output(NodeDrainUpdateResponseSchema),
  postNodeNodeIdEligibility: oc
    .route({ method: 'POST', path: '/node/{nodeId}/eligibility', tags: ['Nodes'] })
    .input(
      type({
        nodeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'Eligibility?': type('string'),
        'NodeID?': type('string'),
      }),
    )
    .output(NodeEligibilityUpdateResponseSchema),
  postNodeNodeIdPurge: oc
    .route({ method: 'POST', path: '/node/{nodeId}/purge', tags: ['Nodes'] })
    .input(
      type({
        nodeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(NodePurgeResponseSchema),
  getNodes: oc
    .route({ method: 'GET', path: '/nodes', tags: ['Nodes'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'resources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(NodeListStubSchema).array()),
  getOperatorAutopilotConfiguration: oc
    .route({ method: 'GET', path: '/operator/autopilot/configuration', tags: ['Operator'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(AutopilotConfigurationSchema),
  putOperatorAutopilotConfiguration: oc
    .route({ method: 'PUT', path: '/operator/autopilot/configuration', tags: ['Operator'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'CleanupDeadServers?': type('boolean'),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'DisableUpgradeMigration?': type('boolean'),
        'EnableCustomUpgrades?': type('boolean'),
        'EnableRedundancyZones?': type('boolean'),
        'LastContactThreshold?': type('string'),
        'MaxTrailingLogs?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'MinQuorum?': type('number.integer >= 0'),
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'ServerStabilizationTime?': type('string'),
      }),
    )
    .output(type('boolean')),
  getOperatorAutopilotHealth: oc
    .route({ method: 'GET', path: '/operator/autopilot/health', tags: ['Operator'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(OperatorHealthReplySchema),
  getOperatorRaftConfiguration: oc
    .route({ method: 'GET', path: '/operator/raft/configuration', tags: ['Operator'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(RaftConfigurationSchema),
  deleteOperatorRaftPeer: oc
    .route({ method: 'DELETE', path: '/operator/raft/peer', tags: ['Operator'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  getOperatorSchedulerConfiguration: oc
    .route({ method: 'GET', path: '/operator/scheduler/configuration', tags: ['Operator'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(SchedulerConfigurationResponseSchema),
  postOperatorSchedulerConfiguration: oc
    .route({ method: 'POST', path: '/operator/scheduler/configuration', tags: ['Operator'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'MemoryOversubscriptionEnabled?': type('boolean'),
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'PauseEvalBroker?': type('boolean'),
        'PreemptionConfig?': PreemptionConfigSchema,
        'RejectJobRegistration?': type('boolean'),
        'SchedulerAlgorithm?': type('string'),
      }),
    )
    .output(SchedulerSetConfigurationResponseSchema),
  getPluginCsiPluginID: oc
    .route({ method: 'GET', path: '/plugin/csi/{pluginID}', tags: ['Plugins'] })
    .input(
      type({
        pluginID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(CSIPluginSchema).array()),
  getPlugins: oc
    .route({ method: 'GET', path: '/plugins', tags: ['Plugins'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(CSIPluginListStubSchema).array()),
  postQuota: oc
    .route({ method: 'POST', path: '/quota', tags: ['Enterprise'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Description?': type('string'),
        'Limits?': type(QuotaLimitSchema).array(),
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Name?': type('string'),
      }),
    ),
  getQuotaSpecName: oc
    .route({ method: 'GET', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      type({
        specName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(QuotaSpecSchema),
  postQuotaSpecName: oc
    .route({ method: 'POST', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      type({
        specName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Description?': type('string'),
        'Limits?': type(QuotaLimitSchema).array(),
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'Name?': type('string'),
      }),
    ),
  deleteQuotaSpecName: oc
    .route({ method: 'DELETE', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      type({
        specName: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  getQuotas: oc
    .route({ method: 'GET', path: '/quotas', tags: ['Enterprise'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type('unknown[]')),
  getRegions: oc
    .route({ method: 'GET', path: '/regions', tags: ['Regions'] })
    .output(type('string[]')),
  getScalingPolicies: oc
    .route({ method: 'GET', path: '/scaling/policies', tags: ['Scaling'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(ScalingPolicyListStubSchema).array()),
  getScalingPolicyPolicyID: oc
    .route({ method: 'GET', path: '/scaling/policy/{policyID}', tags: ['Scaling'] })
    .input(
      type({
        policyID: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(ScalingPolicySchema),
  postSearch: oc
    .route({ method: 'POST', path: '/search', tags: ['Search'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'AllowStale?': type('boolean'),
        'AuthToken?': type('string'),
        'Context?': type('string'),
        'Filter?': type('string'),
        'Headers?': type({ '[string]': 'string' }),
        'Namespace?': type('string'),
        'NextToken?': type('string'),
        'Params?': type({ '[string]': 'string' }),
        'PerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Prefix?': type('string'),
        'Region?': type('string'),
        'Reverse?': type('boolean'),
        'WaitIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'WaitTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SearchResponseSchema),
  postSearchFuzzy: oc
    .route({ method: 'POST', path: '/search/fuzzy', tags: ['Search'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'AllowStale?': type('boolean'),
        'AuthToken?': type('string'),
        'Context?': type('string'),
        'Filter?': type('string'),
        'Headers?': type({ '[string]': 'string' }),
        'Namespace?': type('string'),
        'NextToken?': type('string'),
        'Params?': type({ '[string]': 'string' }),
        'PerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Prefix?': type('string'),
        'Region?': type('string'),
        'Reverse?': type('boolean'),
        'Text?': type('string'),
        'WaitIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'WaitTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(FuzzySearchResponseSchema),
  getStatusLeader: oc
    .route({ method: 'GET', path: '/status/leader', tags: ['Status'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type('string')),
  getStatusPeers: oc
    .route({ method: 'GET', path: '/status/peers', tags: ['Status'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type('string[]')),
  putSystemGc: oc
    .route({ method: 'PUT', path: '/system/gc', tags: ['System'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  putSystemReconcileSummaries: oc
    .route({ method: 'PUT', path: '/system/reconcile/summaries', tags: ['System'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
      }),
    ),
  postValidateJob: oc
    .route({ method: 'POST', path: '/validate/job', tags: ['Jobs'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Job?': JobSchema,
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
      }),
    )
    .output(JobValidateResponseSchema),
  getVarPath: oc
    .route({ method: 'GET', path: '/var/{path}', tags: ['Variables'] })
    .input(
      type({
        path: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(VariableSchema),
  postVarPath: oc
    .route({ method: 'POST', path: '/var/{path}', tags: ['Variables'] })
    .input(
      type({
        path: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'cas?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'CreateTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Items?': VariableItemsSchema,
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'ModifyTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Namespace?': type('string'),
        'Path?': type('string'),
      }),
    )
    .output(VariableSchema),
  putVarPath: oc
    .route({ method: 'PUT', path: '/var/{path}', tags: ['Variables'] })
    .input(
      type({
        path: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'cas?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'CreateTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Items?': VariableItemsSchema,
        'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'ModifyTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Namespace?': type('string'),
        'Path?': type('string'),
      }),
    )
    .output(VariableSchema),
  deleteVarPath: oc.route({ method: 'DELETE', path: '/var/{path}', tags: ['Variables'] }).input(
    type({
      path: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'cas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'CreateTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Items?': VariableItemsSchema,
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'ModifyTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Namespace?': type('string'),
      'Path?': type('string'),
    }),
  ),
  getVars: oc
    .route({ method: 'GET', path: '/vars', tags: ['Variables'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(type(VariableMetadataSchema).array()),
  getVolumeCsiVolumeId: oc
    .route({ method: 'GET', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      type({
        volumeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
      }),
    )
    .output(CSIVolumeSchema),
  postVolumeCsiVolumeId: oc
    .route({ method: 'POST', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      type({
        volumeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'Volumes?': type(CSIVolumeSchema).array(),
      }),
    ),
  deleteVolumeCsiVolumeId: oc
    .route({ method: 'DELETE', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      type({
        volumeId: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'force?': type('string'),
      }),
    ),
  postVolumeCsiVolumeIdAction: oc
    .route({ method: 'POST', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
    .input(
      type({
        volumeId: type('string'),
        action: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'Volumes?': type(CSIVolumeSchema).array(),
      }),
    ),
  deleteVolumeCsiVolumeIdAction: oc
    .route({ method: 'DELETE', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
    .input(
      type({
        volumeId: type('string'),
        action: type('string'),
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'node?': type('string'),
      }),
    ),
  getVolumes: oc
    .route({ method: 'GET', path: '/volumes', tags: ['Volumes'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'node_id?': type('string'),
        'plugin_id?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(type(CSIVolumeListStubSchema).array()),
  postVolumes: oc
    .route({ method: 'POST', path: '/volumes', tags: ['Volumes'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'Volumes?': type(CSIVolumeSchema).array(),
      }),
    ),
  getVolumesExternal: oc
    .route({ method: 'GET', path: '/volumes/external', tags: ['Volumes'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'plugin_id?': type('string'),
      }),
    )
    .output(CSIVolumeListExternalResponseSchema),
  getVolumesSnapshot: oc
    .route({ method: 'GET', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'wait?': type('string'),
        'stale?': type('string'),
        'prefix?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': type('string'),
        'plugin_id?': type('string'),
      }),
    )
    .output(CSISnapshotListResponseSchema),
  postVolumesSnapshot: oc
    .route({ method: 'POST', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'Namespace?': type('string'),
        'Region?': type('string'),
        'SecretID?': type('string'),
        'Snapshots?': type(CSISnapshotSchema).array(),
      }),
    )
    .output(CSISnapshotCreateResponseSchema),
  deleteVolumesSnapshot: oc
    .route({ method: 'DELETE', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      type({
        'region?': type('string'),
        'namespace?': type('string'),
        'idempotency_token?': type('string'),
        'plugin_id?': type('string'),
        'snapshot_id?': type('string'),
      }),
    ),
}
