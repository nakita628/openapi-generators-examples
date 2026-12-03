import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BasePluginConfigurationSchema,
  PluginInfoSchema,
  PluginSecurityInfoSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const PluginsRouter = t.router({
  getPlugins: t.procedure.output(z.array(PluginInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPluginsSecurityInfo: t.procedure.input(PluginSecurityInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePluginsPluginId: t.procedure
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsPluginIdConfiguration: t.procedure
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }))
    .output(BasePluginConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdConfiguration: t.procedure
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdManifest: t.procedure
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsPluginIdVersion: t.procedure
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdVersionDisable: t.procedure
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdVersionEnable: t.procedure
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsPluginIdVersionImage: t.procedure
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
