import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateWorkspaceSchema, UserWorkspaceListSchema, WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesList: t.procedure.output(v.array(WorkspaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesAllowedDomainAutoInvite: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesUsers: t.procedure.output(UserWorkspaceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesSessionWorkspaceStatus: t.procedure
    .input(v.object({ workspace_ids: v.array(v.string()) }))
    .output(v.record(v.string(), v.picklist(['active', 'archived', 'deleted'])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSessionWorkspaceRetention: t.procedure
    .input(v.object({ workspace_ids: v.array(v.string()) }))
    .output(v.record(v.string(), v.pipe(v.number(), v.integer())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesListAsSuperadmin: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(WorkspaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesCreate: t.procedure.input(CreateWorkspaceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesExists: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspacesExistsUsername: t.procedure
    .input(v.object({ id: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesUnarchiveWorkspace: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesDeleteWorkspace: t.procedure
    .input(v.object({ workspace: v.string(), only_delete_forks: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
