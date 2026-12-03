import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  EvalOptionsSchema,
  EvaluationSchema,
  JobDeregisterResponseSchema,
  JobDispatchResponseSchema,
  JobPlanResponseSchema,
  JobRegisterResponseSchema,
  JobScaleStatusResponseSchema,
  JobSchema,
  JobStabilityResponseSchema,
  JobSummarySchema,
  JobVersionsResponseSchema,
  PeriodicForceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const jobRouter = t.router({
  getJobJobName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          EnforceIndex: Schema.optionalKey(Schema.Boolean),
          EvalPriority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Job: Schema.optionalKey(JobSchema),
          JobModifyIndex: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          ),
          Namespace: Schema.optionalKey(Schema.String),
          PolicyOverride: Schema.optionalKey(Schema.Boolean),
          PreserveCounts: Schema.optionalKey(Schema.Boolean),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobRegisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobJobName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          purge: Schema.optionalKey(Schema.Boolean),
          global: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobDeregisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AllocationListStubSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          all: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameDispatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          JobID: Schema.optionalKey(Schema.String),
          Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Payload: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobDispatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          EvalOptions: Schema.optionalKey(EvalOptionsSchema),
          JobID: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobRegisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameEvaluations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EvaluationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePeriodicForce: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeriodicForceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          Diff: Schema.optionalKey(Schema.Boolean),
          Job: Schema.optionalKey(JobSchema),
          Namespace: Schema.optionalKey(Schema.String),
          PolicyOverride: Schema.optionalKey(Schema.Boolean),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          ConsulToken: Schema.optionalKey(Schema.String),
          EnforcePriorVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          ),
          JobID: Schema.optionalKey(Schema.String),
          JobVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          ),
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
          VaultToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobRegisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobScaleStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          Count: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          Error: Schema.optionalKey(Schema.Boolean),
          Message: Schema.optionalKey(Schema.String),
          Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          Namespace: Schema.optionalKey(Schema.String),
          PolicyOverride: Schema.optionalKey(Schema.Boolean),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
          Target: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobRegisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameStable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          JobID: Schema.optionalKey(Schema.String),
          JobVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          ),
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
          Stable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          jobName: Schema.String,
          diffs: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
