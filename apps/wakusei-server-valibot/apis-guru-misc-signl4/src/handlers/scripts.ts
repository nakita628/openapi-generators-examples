import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InventoryScriptInfoSchema,
  ScriptInstanceDetailsSchema,
  ScriptInstanceInfoRuntimeInformationModelSchema,
} from '../components'

export const getScriptsInstances = os
  .route({
    method: 'GET',
    path: '/scripts/instances',
    tags: ['Scripts'],
    summary: 'Returns all script instances of the SIGNL4 team',
    description: 'Returns all script instances in the subscription.',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.optional(v.string()) }))
  .output(v.array(ScriptInstanceDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsInstances = os
  .route({
    method: 'POST',
    path: '/scripts/instances',
    tags: ['Scripts'],
    summary: 'Creates a new script instance in the in the SIGNL4 team.',
    description: 'Creates a new script instance of the script specified in the request body.',
    successDescription: 'Existing script instance was updated as specified in body.',
  })
  .input(ScriptInstanceDetailsSchema)
  .output(ScriptInstanceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/scripts/instances/{instanceId}',
    tags: ['Scripts'],
    summary:
      'Returns all information about a given script instance which includes its runtime status.',
    description: 'Gets the script instance specified by the passed instance id.',
    successDescription: 'Success',
  })
  .input(v.object({ instanceId: v.string() }))
  .output(ScriptInstanceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScriptsInstancesInstanceId = os
  .route({
    method: 'PUT',
    path: '/scripts/instances/{instanceId}',
    tags: ['Scripts'],
    summary:
      'Updates a given script instance, typically used for updating the configuration of a script.',
    description: 'Updates the specified script instance.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScriptsInstancesInstanceId = os
  .route({
    method: 'DELETE',
    path: '/scripts/instances/{instanceId}',
    tags: ['Scripts'],
    summary: 'Deletes a script instance.',
    description: 'Gets the script instance specified by the passed instance id.',
    successDescription: 'Success',
  })
  .input(v.object({ instanceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScriptsInstancesInstanceIdData = os
  .route({
    method: 'PUT',
    path: '/scripts/instances/{instanceId}/data',
    tags: ['Scripts'],
    summary: 'Updates custom data of a given script instance which includes its display name.',
    description: 'Updates the specified script instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      instanceId: v.string(),
      customScriptDescription: v.optional(v.nullable(v.string())),
      customScriptName: v.optional(v.nullable(v.string())),
      scriptId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ScriptInstanceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsInstancesInstanceIdDisable = os
  .route({
    method: 'POST',
    path: '/scripts/instances/{instanceId}/disable',
    tags: ['Scripts'],
    summary: 'Disables a given script instance.',
    successDescription: 'Success',
  })
  .input(v.object({ instanceId: v.string() }))
  .output(ScriptInstanceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsInstancesInstanceIdEnable = os
  .route({
    method: 'POST',
    path: '/scripts/instances/{instanceId}/enable',
    tags: ['Scripts'],
    summary: 'Enables a script instance.',
    successDescription: 'Success',
  })
  .input(v.object({ instanceId: v.string() }))
  .output(ScriptInstanceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsInventory = os
  .route({
    method: 'GET',
    path: '/scripts/inventory',
    tags: ['Scripts'],
    summary: 'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
    description:
      'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
    successDescription: 'Success',
  })
  .output(v.array(InventoryScriptInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsInventoryParsed = os
  .route({
    method: 'GET',
    path: '/scripts/inventory/parsed',
    tags: ['Scripts'],
    summary: 'Returns all inventory scripts.',
    successDescription: 'Success',
  })
  .input(v.object({ language: v.optional(v.string()) }))
  .output(v.array(InventoryScriptInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsInventoryParsedScriptId = os
  .route({
    method: 'GET',
    path: '/scripts/inventory/parsed/{scriptId}',
    tags: ['Scripts'],
    summary: 'Returns an inventory script by its id.',
    description: 'Gets the script specified by the passed script id.',
    successDescription: 'Success',
  })
  .input(v.object({ scriptId: v.string(), language: v.optional(v.string()) }))
  .output(ScriptInstanceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
