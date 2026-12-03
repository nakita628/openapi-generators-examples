import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PluginMethodResponseDtoSchema,
  PluginResponseDtoSchema,
  PluginTemplateResponseDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTypeSchema,
} from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(z.array(PluginResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMethods: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pluginName: z.string().exactOptional(),
        pluginVersion: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trigger: WorkflowTriggerSchema.exactOptional(),
        type: WorkflowTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(PluginMethodResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsTemplates: t.procedure.output(z.array(PluginTemplateResponseDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPluginsId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(PluginResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
