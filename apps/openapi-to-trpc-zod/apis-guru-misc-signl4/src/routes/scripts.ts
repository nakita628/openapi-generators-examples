import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InventoryScriptInfoSchema,
  ScriptInstanceDetailsSchema,
  ScriptInstanceInfoRuntimeInformationModelSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsInstances: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(z.array(ScriptInstanceDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstances: t.procedure
    .input(ScriptInstanceDetailsSchema)
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInstancesInstanceId: t.procedure
    .input(z.object({ instanceId: z.string() }))
    .output(ScriptInstanceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceId: t.procedure
    .input(
      z.object({
        instanceId: z.string(),
        config: z.any().nullable().exactOptional(),
        customScriptDescription: z.string().nullable().exactOptional(),
        customScriptName: z.string().nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        eventPattern: z.any().nullable().exactOptional(),
        lastModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        runtimeInformation: ScriptInstanceInfoRuntimeInformationModelSchema.exactOptional(),
        scriptId: z.string().nullable().exactOptional(),
        scriptName: z.string().nullable().exactOptional(),
        subscriptionId: z.string().nullable().exactOptional(),
        teamId: z.string().nullable().exactOptional(),
      }),
    )
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsInstancesInstanceId: t.procedure
    .input(z.object({ instanceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceIdData: t.procedure
    .input(
      z.object({
        instanceId: z.string(),
        customScriptDescription: z.string().nullable().exactOptional(),
        customScriptName: z.string().nullable().exactOptional(),
        scriptId: z.string().nullable().exactOptional(),
      }),
    )
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdDisable: t.procedure
    .input(z.object({ instanceId: z.string() }))
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdEnable: t.procedure
    .input(z.object({ instanceId: z.string() }))
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventory: t.procedure.output(z.array(InventoryScriptInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getScriptsInventoryParsed: t.procedure
    .input(z.object({ language: z.string().exactOptional() }))
    .output(z.array(InventoryScriptInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventoryParsedScriptId: t.procedure
    .input(z.object({ scriptId: z.string(), language: z.string().exactOptional() }))
    .output(ScriptInstanceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
