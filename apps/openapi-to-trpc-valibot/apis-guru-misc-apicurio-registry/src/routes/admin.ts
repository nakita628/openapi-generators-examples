import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getAdminArtifactTypes: t.procedure.output(v.array(ArtifactTypeInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfigProperties: t.procedure.output(v.array(ConfigurationPropertySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfigPropertiesPropertyName: t.procedure
    .input(v.object({ propertyName: v.string() }))
    .output(ConfigurationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminConfigPropertiesPropertyName: t.procedure
    .input(v.object({ propertyName: v.string(), value: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminConfigPropertiesPropertyName: t.procedure
    .input(v.object({ propertyName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminExport: t.procedure
    .input(v.partial(v.object({ forBrowser: v.boolean() })))
    .output(DownloadRefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminImport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminLoggers: t.procedure.output(v.array(NamedLogConfigurationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminLoggersLogger: t.procedure
    .input(v.object({ logger: v.string() }))
    .output(NamedLogConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminLoggersLogger: t.procedure
    .input(v.object({ logger: v.string(), level: v.pipe(LogLevelSchema, v.description('')) }))
    .output(NamedLogConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminLoggersLogger: t.procedure
    .input(v.object({ logger: v.string() }))
    .output(NamedLogConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRoleMappings: t.procedure.output(v.array(RoleMappingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRoleMappings: t.procedure.input(RoleMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRoleMappingsPrincipalId: t.procedure
    .input(v.object({ principalId: v.string() }))
    .output(RoleMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRoleMappingsPrincipalId: t.procedure
    .input(v.object({ principalId: v.string(), role: RoleTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRoleMappingsPrincipalId: t.procedure
    .input(v.object({ principalId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRules: t.procedure.output(v.array(RuleTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRules: t.procedure.input(RuleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRulesRule: t.procedure
    .input(v.object({ rule: RuleTypeSchema }))
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRulesRule: t.procedure
    .input(v.object({ rule: RuleTypeSchema, config: v.string(), type: v.optional(RuleTypeSchema) }))
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRulesRule: t.procedure.input(v.object({ rule: RuleTypeSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
