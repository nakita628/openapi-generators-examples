import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GitopsFileResponseSchema,
  GitopsRepositoryFilePreviewPayloadSchema,
  PortainerSourceSchema,
  SourcesConnectionTestResultSchema,
  SourcesGitAuthenticationUpdatePayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesSourceDetailSchema,
  SourcesSourceSchema,
  SourcesWorkflowSchema,
  WorkflowsStatusSummarySchema,
  WorkflowsWorkflowSchema,
} from '../components'

const t = initTRPC.create()

export const gitopsRouter = t.router({
  postGitopsRepoFilePreview: t.procedure
    .input(Schema.toStandardSchemaV1(GitopsRepositoryFilePreviewPayloadSchema))
    .output(Schema.toStandardSchemaV1(GitopsFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['git', 'helm', 'oci'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SourcesSourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SourcesSourceDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGitopsSourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          authentication: Schema.optionalKey(SourcesGitAuthenticationUpdatePayloadSchema),
          interval: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          tlsSkipVerify: Schema.optionalKey(Schema.Boolean),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGitopsSourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGitopsSourcesIdAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          public: Schema.optionalKey(Schema.Boolean),
          teams: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          users: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          authentication: Schema.optionalKey(SourcesGitAuthenticationUpdatePayloadSchema),
          interval: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          tlsSkipVerify: Schema.optionalKey(Schema.Boolean),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourcesConnectionTestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesIdWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SourcesWorkflowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesGit: t.procedure
    .input(Schema.toStandardSchemaV1(SourcesGitSourceCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesSummary: t.procedure
    .output(Schema.toStandardSchemaV1(WorkflowsStatusSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesTest: t.procedure
    .input(Schema.toStandardSchemaV1(SourcesGitSourceCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(SourcesConnectionTestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals(['name', 'status', 'creationDate', 'lastSyncDate']),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          endpointIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Literals(['healthy', 'syncing', 'error', 'paused', 'unknown']),
          ),
          type: Schema.optionalKey(Schema.Literal('stack')),
          platform: Schema.optionalKey(
            Schema.Literals(['dockerStandalone', 'dockerSwarm', 'kubernetes']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkflowsWorkflowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WorkflowsWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsSummary: t.procedure
    .output(Schema.toStandardSchemaV1(WorkflowsStatusSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
