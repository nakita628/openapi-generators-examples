import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdminBuildCancelResultSchema,
  AdminSandboxKillResultSchema,
  AdminSandboxSchema,
  AdminTeamRunningSandboxCountsSchema,
  CreatedTeamAPIKeySchema,
  TeamAPIKeySchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminTeamsTeamIDSandboxesKill: t.procedure
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminSandboxKillResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSandboxesRunningCounts: t.procedure
    .output(AdminTeamRunningSandboxCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSandboxesSandboxID: t.procedure
    .input(z.object({ sandboxID: z.string() }))
    .output(AdminSandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTeamsTeamIDBuildsCancel: t.procedure
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminBuildCancelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminTeamsTeamIDApiKeys: t.procedure
    .input(z.object({ teamID: z.uuid() }))
    .output(z.array(TeamAPIKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTeamsTeamIDApiKeys: t.procedure
    .input(
      z.object({ teamID: z.uuid(), name: z.string().meta({ description: 'Name of the API key' }) }),
    )
    .output(CreatedTeamAPIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminTeamsTeamIDApiKeysApiKeyID: t.procedure
    .input(z.object({ teamID: z.uuid(), apiKeyID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
