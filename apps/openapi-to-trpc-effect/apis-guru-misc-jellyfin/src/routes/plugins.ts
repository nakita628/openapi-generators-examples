import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BasePluginConfigurationSchema,
  PluginInfoSchema,
  PluginSecurityInfoSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const PluginsRouter = t.router({
  getPlugins: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PluginInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSecurityInfo: t.procedure
    .input(Schema.toStandardSchemaV1(PluginSecurityInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsPluginId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsPluginIdConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BasePluginConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdManifest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsPluginIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
          version: VersionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdVersionDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
          version: VersionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdVersionEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
          version: VersionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsPluginIdVersionImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Plugin id.' }),
          version: VersionSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
