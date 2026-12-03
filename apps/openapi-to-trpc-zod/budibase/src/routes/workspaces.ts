import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .output(WorkspaceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        workspaceId: z.string().default('{{workspaceId}}'),
        name: z.string().meta({ description: 'The name of the app.' }),
        url: z
          .string()
          .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' })
          .exactOptional(),
      }),
    )
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .output(WorkspaceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdPublish: t.procedure
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .output(DeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdUnpublish: t.procedure
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdImport: t.procedure
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdExport: t.procedure
    .input(
      z.object({
        workspaceId: z.string().default('{{workspaceId}}'),
        encryptPassword: z
          .string()
          .meta({ description: 'An optional password used to encrypt the export.' }),
        excludeRows: z
          .boolean()
          .meta({
            description: 'Set whether the internal table rows should be excluded from the export.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdGroups: t.procedure
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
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
