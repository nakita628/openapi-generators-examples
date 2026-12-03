import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IntegrationsSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(Schema.toStandardSchemaV1(IntegrationsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraCloudProjects: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraIssueTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraIssuePrioritySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraIssueStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjects: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraIssueTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraIssuePrioritySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraIssueStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
