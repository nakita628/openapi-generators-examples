import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateWorkspaceSchema, UserWorkspaceListSchema, WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesList: t.procedure.output(z.array(WorkspaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesAllowedDomainAutoInvite: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesUsers: t.procedure.output(UserWorkspaceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesSessionWorkspaceStatus: t.procedure
    .input(z.object({ workspace_ids: z.array(z.string()) }))
    .output(z.record(z.string(), z.enum(['active', 'archived', 'deleted'])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSessionWorkspaceRetention: t.procedure
    .input(z.object({ workspace_ids: z.array(z.string()) }))
    .output(z.record(z.string(), z.int()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesListAsSuperadmin: t.procedure
    .input(z.object({ page: z.int().exactOptional(), per_page: z.int().exactOptional() }))
    .output(z.array(WorkspaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesCreate: t.procedure.input(CreateWorkspaceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesExists: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesExistsUsername: t.procedure
    .input(z.object({ id: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesUnarchiveWorkspace: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesDeleteWorkspace: t.procedure
    .input(z.object({ workspace: z.string(), only_delete_forks: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
