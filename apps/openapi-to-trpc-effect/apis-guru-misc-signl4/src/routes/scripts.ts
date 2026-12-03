import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InventoryScriptInfoSchema,
  ScriptInstanceDetailsSchema,
  ScriptInstanceInfoRuntimeInformationModelSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ScriptInstanceDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstances: t.procedure
    .input(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .output(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInstancesInstanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String,
          config: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          customScriptDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
          customScriptName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enabled: Schema.optionalKey(Schema.Boolean),
          eventPattern: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          lastModified: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          runtimeInformation: Schema.optionalKey(ScriptInstanceInfoRuntimeInformationModelSchema),
          scriptId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          scriptName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsInstancesInstanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String,
          customScriptDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
          customScriptName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          scriptId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventory: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventoryParsed: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventoryParsedScriptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scriptId: Schema.String, language: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
