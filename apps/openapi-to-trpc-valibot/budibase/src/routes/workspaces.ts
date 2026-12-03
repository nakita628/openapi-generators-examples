import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeploymentOutputSchema,
  NameSearchSchema,
  UserGroupListSchema,
  WorkspaceOutputSchema,
  WorkspaceSchema,
  WorkspaceSearchSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  postWorkspaces: t.procedure
    .input(WorkspaceSchema)
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
    .output(WorkspaceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        workspaceId: v.optional(v.string(), '{{workspaceId}}'),
        name: v.pipe(v.string(), v.description('The name of the app.')),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL by which the app is accessed, this must be URL encoded.'),
          ),
        ),
      }),
    )
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdPublish: t.procedure
    .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
    .output(DeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdUnpublish: t.procedure
    .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdImport: t.procedure
    .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdExport: t.procedure
    .input(
      v.object({
        workspaceId: v.optional(v.string(), '{{workspaceId}}'),
        encryptPassword: v.pipe(
          v.string(),
          v.description('An optional password used to encrypt the export.'),
        ),
        excludeRows: v.pipe(
          v.boolean(),
          v.description('Set whether the internal table rows should be excluded from the export.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdGroups: t.procedure
    .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
    .output(UserGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSearch: t.procedure
    .input(NameSearchSchema)
    .output(WorkspaceSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
