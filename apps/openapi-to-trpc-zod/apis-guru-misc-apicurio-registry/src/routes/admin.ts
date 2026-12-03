import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArtifactTypeInfoSchema,
  ConfigurationPropertySchema,
  DownloadRefSchema,
  LogLevelSchema,
  NamedLogConfigurationSchema,
  RoleMappingSchema,
  RoleTypeSchema,
  RuleSchema,
  RuleTypeSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminArtifactTypes: t.procedure.output(z.array(ArtifactTypeInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfigProperties: t.procedure.output(z.array(ConfigurationPropertySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfigPropertiesPropertyName: t.procedure
    .input(z.object({ propertyName: z.string() }))
    .output(ConfigurationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminConfigPropertiesPropertyName: t.procedure
    .input(z.object({ propertyName: z.string(), value: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminConfigPropertiesPropertyName: t.procedure
    .input(z.object({ propertyName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminExport: t.procedure
    .input(z.object({ forBrowser: z.boolean().exactOptional() }))
    .output(DownloadRefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminImport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminLoggers: t.procedure.output(z.array(NamedLogConfigurationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminLoggersLogger: t.procedure
    .input(z.object({ logger: z.string() }))
    .output(NamedLogConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminLoggersLogger: t.procedure
    .input(z.object({ logger: z.string(), level: LogLevelSchema.meta({ description: '' }) }))
    .output(NamedLogConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminLoggersLogger: t.procedure
    .input(z.object({ logger: z.string() }))
    .output(NamedLogConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRoleMappings: t.procedure.output(z.array(RoleMappingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRoleMappings: t.procedure.input(RoleMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRoleMappingsPrincipalId: t.procedure
    .input(z.object({ principalId: z.string() }))
    .output(RoleMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRoleMappingsPrincipalId: t.procedure
    .input(z.object({ principalId: z.string(), role: RoleTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRoleMappingsPrincipalId: t.procedure
    .input(z.object({ principalId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRules: t.procedure.output(z.array(RuleTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRules: t.procedure.input(RuleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRulesRule: t.procedure
    .input(z.object({ rule: RuleTypeSchema }))
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRulesRule: t.procedure
    .input(
      z.object({ rule: RuleTypeSchema, config: z.string(), type: RuleTypeSchema.exactOptional() }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRulesRule: t.procedure.input(z.object({ rule: RuleTypeSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
