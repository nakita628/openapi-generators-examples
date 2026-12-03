import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema),
  getAclPolicies: oc
    .route({ method: 'GET', path: '/acl/policies', tags: ['ACL'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ACLPolicyListStubSchema)),
  getAclPolicyPolicyName: oc
    .route({ method: 'GET', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      z.object({
        policyName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(ACLPolicySchema),
  postAclPolicyPolicyName: oc
    .route({ method: 'POST', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      z.object({
        policyName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        JobACL: JobACLSchema.exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
        Rules: z.string().exactOptional(),
      }),
    ),
  deleteAclPolicyPolicyName: oc
    .route({ method: 'DELETE', path: '/acl/policy/{policyName}', tags: ['ACL'] })
    .input(
      z.object({
        policyName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  getAclToken: oc
    .route({ method: 'GET', path: '/acl/token', tags: ['ACL'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema),
  getAclTokenTokenAccessor: oc
    .route({ method: 'GET', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      z.object({
        tokenAccessor: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema),
  postAclTokenTokenAccessor: oc
    .route({ method: 'POST', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      z.object({
        tokenAccessor: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        AccessorID: z.string().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        CreateTime: z.iso.datetime({ offset: true }).exactOptional(),
        ExpirationTTL: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ExpirationTime: z.iso.datetime({ offset: true }).exactOptional(),
        Global: z.boolean().exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
        Policies: z.array(z.string()).exactOptional(),
        Roles: z.array(ACLTokenRoleLinkSchema).exactOptional(),
        SecretID: z.string().exactOptional(),
        Type: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema),
  deleteAclTokenTokenAccessor: oc
    .route({ method: 'DELETE', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
    .input(
      z.object({
        tokenAccessor: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  postAclTokenOnetime: oc
    .route({ method: 'POST', path: '/acl/token/onetime', tags: ['ACL'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .output(OneTimeTokenSchema),
  postAclTokenOnetimeExchange: oc
    .route({ method: 'POST', path: '/acl/token/onetime/exchange', tags: ['ACL'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        OneTimeSecretID: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema),
  getAclTokens: oc
    .route({ method: 'GET', path: '/acl/tokens', tags: ['ACL'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ACLTokenListStubSchema)),
  getAllocationAllocID: oc
    .route({ method: 'GET', path: '/allocation/{allocID}', tags: ['Allocations'] })
    .input(
      z.object({
        allocID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(AllocationSchema),
  getAllocationAllocIDServices: oc
    .route({ method: 'GET', path: '/allocation/{allocID}/services', tags: ['Allocations'] })
    .input(
      z.object({
        allocID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ServiceRegistrationSchema)),
  postAllocationAllocIDStop: oc
    .route({ method: 'POST', path: '/allocation/{allocID}/stop', tags: ['Allocations'] })
    .input(
      z.object({
        allocID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        no_shutdown_delay: z.stringbool().exactOptional(),
      }),
    )
    .output(AllocStopResponseSchema),
  getAllocations: oc
    .route({ method: 'GET', path: '/allocations', tags: ['Allocations'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        resources: z.stringbool().exactOptional(),
        task_states: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(AllocationListStubSchema)),
  getDeploymentDeploymentID: oc
    .route({ method: 'GET', path: '/deployment/{deploymentID}', tags: ['Deployments'] })
    .input(
      z.object({
        deploymentID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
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
      z.object({
        deploymentID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        DeploymentID: z.string().exactOptional(),
        HealthyAllocationIDs: z.array(z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        UnhealthyAllocationIDs: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  getDeploymentAllocationsDeploymentID: oc
    .route({ method: 'GET', path: '/deployment/allocations/{deploymentID}', tags: ['Deployments'] })
    .input(
      z.object({
        deploymentID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(AllocationListStubSchema)),
  postDeploymentFailDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/fail/{deploymentID}', tags: ['Deployments'] })
    .input(
      z.object({
        deploymentID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentPauseDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/pause/{deploymentID}', tags: ['Deployments'] })
    .input(
      z.object({
        deploymentID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        DeploymentID: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Pause: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentPromoteDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/promote/{deploymentID}', tags: ['Deployments'] })
    .input(
      z.object({
        deploymentID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        All: z.boolean().exactOptional(),
        DeploymentID: z.string().exactOptional(),
        Groups: z.array(z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  postDeploymentUnblockDeploymentID: oc
    .route({ method: 'POST', path: '/deployment/unblock/{deploymentID}', tags: ['Deployments'] })
    .input(
      z.object({
        deploymentID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        DeploymentID: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema),
  getDeployments: oc
    .route({ method: 'GET', path: '/deployments', tags: ['Deployments'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(DeploymentSchema)),
  getEvaluationEvalID: oc
    .route({ method: 'GET', path: '/evaluation/{evalID}', tags: ['Evaluations'] })
    .input(
      z.object({
        evalID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(EvaluationSchema),
  getEvaluationEvalIDAllocations: oc
    .route({ method: 'GET', path: '/evaluation/{evalID}/allocations', tags: ['Evaluations'] })
    .input(
      z.object({
        evalID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(AllocationListStubSchema)),
  getEvaluations: oc
    .route({ method: 'GET', path: '/evaluations', tags: ['Evaluations'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(EvaluationSchema)),
  getJobJobName: oc
    .route({ method: 'GET', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(JobSchema),
  postJobJobName: oc
    .route({ method: 'POST', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        EnforceIndex: z.boolean().exactOptional(),
        EvalPriority: z.int().exactOptional(),
        Job: JobSchema.exactOptional(),
        JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        PreserveCounts: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema),
  deleteJobJobName: oc
    .route({ method: 'DELETE', path: '/job/{jobName}', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        purge: z.stringbool().exactOptional(),
        global: z.stringbool().exactOptional(),
      }),
    )
    .output(JobDeregisterResponseSchema),
  getJobJobNameAllocations: oc
    .route({ method: 'GET', path: '/job/{jobName}/allocations', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        all: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(AllocationListStubSchema)),
  getJobJobNameDeployment: oc
    .route({ method: 'GET', path: '/job/{jobName}/deployment', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(DeploymentSchema),
  getJobJobNameDeployments: oc
    .route({ method: 'GET', path: '/job/{jobName}/deployments', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        all: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DeploymentSchema)),
  postJobJobNameDispatch: oc
    .route({ method: 'POST', path: '/job/{jobName}/dispatch', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        JobID: z.string().exactOptional(),
        Meta: z.record(z.string(), z.string()).exactOptional(),
        Payload: z.string().exactOptional(),
      }),
    )
    .output(JobDispatchResponseSchema),
  postJobJobNameEvaluate: oc
    .route({ method: 'POST', path: '/job/{jobName}/evaluate', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        EvalOptions: EvalOptionsSchema.exactOptional(),
        JobID: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema),
  getJobJobNameEvaluations: oc
    .route({ method: 'GET', path: '/job/{jobName}/evaluations', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(EvaluationSchema)),
  postJobJobNamePeriodicForce: oc
    .route({ method: 'POST', path: '/job/{jobName}/periodic/force', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .output(PeriodicForceResponseSchema),
  postJobJobNamePlan: oc
    .route({ method: 'POST', path: '/job/{jobName}/plan', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Diff: z.boolean().exactOptional(),
        Job: JobSchema.exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobPlanResponseSchema),
  postJobJobNameRevert: oc
    .route({ method: 'POST', path: '/job/{jobName}/revert', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        ConsulToken: z.string().exactOptional(),
        EnforcePriorVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
        JobID: z.string().exactOptional(),
        JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        VaultToken: z.string().exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema),
  getJobJobNameScale: oc
    .route({ method: 'GET', path: '/job/{jobName}/scale', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(JobScaleStatusResponseSchema),
  postJobJobNameScale: oc
    .route({ method: 'POST', path: '/job/{jobName}/scale', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Error: z.boolean().exactOptional(),
        Message: z.string().exactOptional(),
        Meta: z.record(z.string(), z.any()).exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Target: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema),
  postJobJobNameStable: oc
    .route({ method: 'POST', path: '/job/{jobName}/stable', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        JobID: z.string().exactOptional(),
        JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Stable: z.boolean().exactOptional(),
      }),
    )
    .output(JobStabilityResponseSchema),
  getJobJobNameSummary: oc
    .route({ method: 'GET', path: '/job/{jobName}/summary', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(JobSummarySchema),
  getJobJobNameVersions: oc
    .route({ method: 'GET', path: '/job/{jobName}/versions', tags: ['Jobs'] })
    .input(
      z.object({
        jobName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        diffs: z.stringbool().exactOptional(),
      }),
    )
    .output(JobVersionsResponseSchema),
  getJobs: oc
    .route({ method: 'GET', path: '/jobs', tags: ['Jobs'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(JobListStubSchema)),
  postJobs: oc
    .route({ method: 'POST', path: '/jobs', tags: ['Jobs'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        EnforceIndex: z.boolean().exactOptional(),
        EvalPriority: z.int().exactOptional(),
        Job: JobSchema.exactOptional(),
        JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        PreserveCounts: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema),
  postJobsParse: oc
    .route({ method: 'POST', path: '/jobs/parse', tags: ['Jobs'] })
    .input(JobsParseRequestSchema)
    .output(JobSchema),
  getMetrics: oc
    .route({ method: 'GET', path: '/metrics', tags: ['Metrics'] })
    .input(z.object({ format: z.string().exactOptional() }))
    .output(MetricsSummarySchema),
  postNamespace: oc
    .route({ method: 'POST', path: '/namespace', tags: ['Namespaces'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  getNamespaceNamespaceName: oc
    .route({ method: 'GET', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      z.object({
        namespaceName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(NamespaceSchema),
  postNamespaceNamespaceName: oc
    .route({ method: 'POST', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      z.object({
        namespaceName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Capabilities: NamespaceCapabilitiesSchema.exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        Meta: z.record(z.string(), z.string()).exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
        Quota: z.string().exactOptional(),
      }),
    ),
  deleteNamespaceNamespaceName: oc
    .route({ method: 'DELETE', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
    .input(
      z.object({
        namespaceName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  getNamespaces: oc
    .route({ method: 'GET', path: '/namespaces', tags: ['Namespaces'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(NamespaceSchema)),
  getNodeNodeId: oc
    .route({ method: 'GET', path: '/node/{nodeId}', tags: ['Nodes'] })
    .input(
      z.object({
        nodeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(NodeSchema),
  getNodeNodeIdAllocations: oc
    .route({ method: 'GET', path: '/node/{nodeId}/allocations', tags: ['Nodes'] })
    .input(
      z.object({
        nodeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(AllocationListStubSchema)),
  postNodeNodeIdDrain: oc
    .route({ method: 'POST', path: '/node/{nodeId}/drain', tags: ['Nodes'] })
    .input(
      z.object({
        nodeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        DrainSpec: DrainSpecSchema.exactOptional(),
        MarkEligible: z.boolean().exactOptional(),
        Meta: z.record(z.string(), z.string()).exactOptional(),
        NodeID: z.string().exactOptional(),
      }),
    )
    .output(NodeDrainUpdateResponseSchema),
  postNodeNodeIdEligibility: oc
    .route({ method: 'POST', path: '/node/{nodeId}/eligibility', tags: ['Nodes'] })
    .input(
      z.object({
        nodeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        Eligibility: z.string().exactOptional(),
        NodeID: z.string().exactOptional(),
      }),
    )
    .output(NodeEligibilityUpdateResponseSchema),
  postNodeNodeIdPurge: oc
    .route({ method: 'POST', path: '/node/{nodeId}/purge', tags: ['Nodes'] })
    .input(
      z.object({
        nodeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(NodePurgeResponseSchema),
  getNodes: oc
    .route({ method: 'GET', path: '/nodes', tags: ['Nodes'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        resources: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(NodeListStubSchema)),
  getOperatorAutopilotConfiguration: oc
    .route({ method: 'GET', path: '/operator/autopilot/configuration', tags: ['Operator'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(AutopilotConfigurationSchema),
  putOperatorAutopilotConfiguration: oc
    .route({ method: 'PUT', path: '/operator/autopilot/configuration', tags: ['Operator'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        CleanupDeadServers: z.boolean().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        DisableUpgradeMigration: z.boolean().exactOptional(),
        EnableCustomUpgrades: z.boolean().exactOptional(),
        EnableRedundancyZones: z.boolean().exactOptional(),
        LastContactThreshold: z.string().exactOptional(),
        MaxTrailingLogs: z.int().min(0).max(18446744073709552000).exactOptional(),
        MinQuorum: z.int().min(0).exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        ServerStabilizationTime: z.string().exactOptional(),
      }),
    )
    .output(z.boolean()),
  getOperatorAutopilotHealth: oc
    .route({ method: 'GET', path: '/operator/autopilot/health', tags: ['Operator'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(OperatorHealthReplySchema),
  getOperatorRaftConfiguration: oc
    .route({ method: 'GET', path: '/operator/raft/configuration', tags: ['Operator'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(RaftConfigurationSchema),
  deleteOperatorRaftPeer: oc
    .route({ method: 'DELETE', path: '/operator/raft/peer', tags: ['Operator'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  getOperatorSchedulerConfiguration: oc
    .route({ method: 'GET', path: '/operator/scheduler/configuration', tags: ['Operator'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(SchedulerConfigurationResponseSchema),
  postOperatorSchedulerConfiguration: oc
    .route({ method: 'POST', path: '/operator/scheduler/configuration', tags: ['Operator'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        MemoryOversubscriptionEnabled: z.boolean().exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        PauseEvalBroker: z.boolean().exactOptional(),
        PreemptionConfig: PreemptionConfigSchema.exactOptional(),
        RejectJobRegistration: z.boolean().exactOptional(),
        SchedulerAlgorithm: z.string().exactOptional(),
      }),
    )
    .output(SchedulerSetConfigurationResponseSchema),
  getPluginCsiPluginID: oc
    .route({ method: 'GET', path: '/plugin/csi/{pluginID}', tags: ['Plugins'] })
    .input(
      z.object({
        pluginID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(CSIPluginSchema)),
  getPlugins: oc
    .route({ method: 'GET', path: '/plugins', tags: ['Plugins'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(CSIPluginListStubSchema)),
  postQuota: oc
    .route({ method: 'POST', path: '/quota', tags: ['Enterprise'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        Limits: z.array(QuotaLimitSchema).exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
      }),
    ),
  getQuotaSpecName: oc
    .route({ method: 'GET', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      z.object({
        specName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(QuotaSpecSchema),
  postQuotaSpecName: oc
    .route({ method: 'POST', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      z.object({
        specName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        Limits: z.array(QuotaLimitSchema).exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
      }),
    ),
  deleteQuotaSpecName: oc
    .route({ method: 'DELETE', path: '/quota/{specName}', tags: ['Enterprise'] })
    .input(
      z.object({
        specName: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  getQuotas: oc
    .route({ method: 'GET', path: '/quotas', tags: ['Enterprise'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.any())),
  getRegions: oc
    .route({ method: 'GET', path: '/regions', tags: ['Regions'] })
    .output(z.array(z.string())),
  getScalingPolicies: oc
    .route({ method: 'GET', path: '/scaling/policies', tags: ['Scaling'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScalingPolicyListStubSchema)),
  getScalingPolicyPolicyID: oc
    .route({ method: 'GET', path: '/scaling/policy/{policyID}', tags: ['Scaling'] })
    .input(
      z.object({
        policyID: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(ScalingPolicySchema),
  postSearch: oc
    .route({ method: 'POST', path: '/search', tags: ['Search'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        AllowStale: z.boolean().exactOptional(),
        AuthToken: z.string().exactOptional(),
        Context: z.string().exactOptional(),
        Filter: z.string().exactOptional(),
        Headers: z.record(z.string(), z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Params: z.record(z.string(), z.string()).exactOptional(),
        PerPage: z.int32().exactOptional(),
        Prefix: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        Reverse: z.boolean().exactOptional(),
        WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        WaitTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema),
  postSearchFuzzy: oc
    .route({ method: 'POST', path: '/search/fuzzy', tags: ['Search'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        AllowStale: z.boolean().exactOptional(),
        AuthToken: z.string().exactOptional(),
        Context: z.string().exactOptional(),
        Filter: z.string().exactOptional(),
        Headers: z.record(z.string(), z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Params: z.record(z.string(), z.string()).exactOptional(),
        PerPage: z.int32().exactOptional(),
        Prefix: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        Reverse: z.boolean().exactOptional(),
        Text: z.string().exactOptional(),
        WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        WaitTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(FuzzySearchResponseSchema),
  getStatusLeader: oc
    .route({ method: 'GET', path: '/status/leader', tags: ['Status'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.string()),
  getStatusPeers: oc
    .route({ method: 'GET', path: '/status/peers', tags: ['Status'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  putSystemGc: oc
    .route({ method: 'PUT', path: '/system/gc', tags: ['System'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  putSystemReconcileSummaries: oc
    .route({ method: 'PUT', path: '/system/reconcile/summaries', tags: ['System'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
  postValidateJob: oc
    .route({ method: 'POST', path: '/validate/job', tags: ['Jobs'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Job: JobSchema.exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobValidateResponseSchema),
  getVarPath: oc
    .route({ method: 'GET', path: '/var/{path}', tags: ['Variables'] })
    .input(
      z.object({
        path: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(VariableSchema),
  postVarPath: oc
    .route({ method: 'POST', path: '/var/{path}', tags: ['Variables'] })
    .input(
      z.object({
        path: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        cas: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        CreateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Items: VariableItemsSchema.exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        ModifyTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Namespace: z.string().exactOptional(),
        Path: z.string().exactOptional(),
      }),
    )
    .output(VariableSchema),
  putVarPath: oc
    .route({ method: 'PUT', path: '/var/{path}', tags: ['Variables'] })
    .input(
      z.object({
        path: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        cas: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        CreateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Items: VariableItemsSchema.exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        ModifyTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Namespace: z.string().exactOptional(),
        Path: z.string().exactOptional(),
      }),
    )
    .output(VariableSchema),
  deleteVarPath: oc.route({ method: 'DELETE', path: '/var/{path}', tags: ['Variables'] }).input(
    z.object({
      path: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      cas: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      CreateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Items: VariableItemsSchema.exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      ModifyTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Namespace: z.string().exactOptional(),
      Path: z.string().exactOptional(),
    }),
  ),
  getVars: oc
    .route({ method: 'GET', path: '/vars', tags: ['Variables'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(VariableMetadataSchema)),
  getVolumeCsiVolumeId: oc
    .route({ method: 'GET', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      z.object({
        volumeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(CSIVolumeSchema),
  postVolumeCsiVolumeId: oc
    .route({ method: 'POST', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      z.object({
        volumeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Volumes: z.array(CSIVolumeSchema).exactOptional(),
      }),
    ),
  deleteVolumeCsiVolumeId: oc
    .route({ method: 'DELETE', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
    .input(
      z.object({
        volumeId: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    ),
  postVolumeCsiVolumeIdAction: oc
    .route({ method: 'POST', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
    .input(
      z.object({
        volumeId: z.string(),
        action: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Volumes: z.array(CSIVolumeSchema).exactOptional(),
      }),
    ),
  deleteVolumeCsiVolumeIdAction: oc
    .route({ method: 'DELETE', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
    .input(
      z.object({
        volumeId: z.string(),
        action: z.string(),
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        node: z.string().exactOptional(),
      }),
    ),
  getVolumes: oc
    .route({ method: 'GET', path: '/volumes', tags: ['Volumes'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        node_id: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.array(CSIVolumeListStubSchema)),
  postVolumes: oc
    .route({ method: 'POST', path: '/volumes', tags: ['Volumes'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Volumes: z.array(CSIVolumeSchema).exactOptional(),
      }),
    ),
  getVolumesExternal: oc
    .route({ method: 'GET', path: '/volumes/external', tags: ['Volumes'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
      }),
    )
    .output(CSIVolumeListExternalResponseSchema),
  getVolumesSnapshot: oc
    .route({ method: 'GET', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
      }),
    )
    .output(CSISnapshotListResponseSchema),
  postVolumesSnapshot: oc
    .route({ method: 'POST', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Snapshots: z.array(CSISnapshotSchema).exactOptional(),
      }),
    )
    .output(CSISnapshotCreateResponseSchema),
  deleteVolumesSnapshot: oc
    .route({ method: 'DELETE', path: '/volumes/snapshot', tags: ['Volumes'] })
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
        snapshot_id: z.string().exactOptional(),
      }),
    ),
}
