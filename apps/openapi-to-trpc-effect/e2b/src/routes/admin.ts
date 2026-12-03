import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AdminSandboxKillResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSandboxesRunningCounts: t.procedure
    .output(Schema.toStandardSchemaV1(AdminTeamRunningSandboxCountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSandboxesSandboxID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })))
    .output(Schema.toStandardSchemaV1(AdminSandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTeamsTeamIDBuildsCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AdminBuildCancelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminTeamsTeamIDApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamAPIKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTeamsTeamIDApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamID: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({ description: 'Name of the API key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatedTeamAPIKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminTeamsTeamIDApiKeysApiKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()), apiKeyID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
