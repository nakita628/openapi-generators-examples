import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IntegrationsSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(IntegrationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraCloudProjects: t.procedure.output(v.array(JiraProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypes: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      }),
    )
    .output(v.array(JiraIssueTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    )
    .output(v.array(JiraIssuePrioritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    )
    .output(v.array(JiraIssueStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjects: t.procedure.output(v.array(JiraProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypes: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      }),
    )
    .output(v.array(JiraIssueTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    )
    .output(v.array(JiraIssuePrioritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    )
    .output(v.array(JiraIssueStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
