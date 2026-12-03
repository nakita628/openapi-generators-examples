import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InventoryScriptInfoSchema,
  ScriptInstanceDetailsSchema,
  ScriptInstanceInfoRuntimeInformationModelSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsInstances: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .output(v.array(ScriptInstanceDetailsSchema))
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
    .input(v.object({ instanceId: v.string() }))
    .output(ScriptInstanceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceId: t.procedure
    .input(
      v.object({
        instanceId: v.string(),
        config: v.optional(v.nullable(v.any())),
        customScriptDescription: v.optional(v.nullable(v.string())),
        customScriptName: v.optional(v.nullable(v.string())),
        enabled: v.optional(v.boolean()),
        eventPattern: v.optional(v.nullable(v.any())),
        lastModified: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        runtimeInformation: v.optional(ScriptInstanceInfoRuntimeInformationModelSchema),
        scriptId: v.optional(v.nullable(v.string())),
        scriptName: v.optional(v.nullable(v.string())),
        subscriptionId: v.optional(v.nullable(v.string())),
        teamId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsInstancesInstanceId: t.procedure
    .input(v.object({ instanceId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceIdData: t.procedure
    .input(
      v.object({
        instanceId: v.string(),
        customScriptDescription: v.optional(v.nullable(v.string())),
        customScriptName: v.optional(v.nullable(v.string())),
        scriptId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdDisable: t.procedure
    .input(v.object({ instanceId: v.string() }))
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdEnable: t.procedure
    .input(v.object({ instanceId: v.string() }))
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventory: t.procedure.output(v.array(InventoryScriptInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getScriptsInventoryParsed: t.procedure
    .input(v.partial(v.object({ language: v.string() })))
    .output(v.array(InventoryScriptInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventoryParsedScriptId: t.procedure
    .input(v.object({ scriptId: v.string(), language: v.optional(v.string()) }))
    .output(ScriptInstanceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
