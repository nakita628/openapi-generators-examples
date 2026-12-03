import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ teamId: z.string().exactOptional() }))
  .output(z.array(ScriptInstanceDetailsSchema))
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
  .input(z.object({ instanceId: z.string() }))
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
  .input(z.object({ instanceId: z.string() }))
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
    z.object({
      instanceId: z.string(),
      customScriptDescription: z.string().nullable().exactOptional(),
      customScriptName: z.string().nullable().exactOptional(),
      scriptId: z.string().nullable().exactOptional(),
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
  .input(z.object({ instanceId: z.string() }))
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
  .input(z.object({ instanceId: z.string() }))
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
  .output(z.array(InventoryScriptInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsInventoryParsed = os
  .route({
    method: 'GET',
    path: '/scripts/inventory/parsed',
    tags: ['Scripts'],
    summary: 'Returns all inventory scripts.',
    successDescription: 'Success',
  })
  .input(z.object({ language: z.string().exactOptional() }))
  .output(z.array(InventoryScriptInfoSchema))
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
  .input(z.object({ scriptId: z.string(), language: z.string().exactOptional() }))
  .output(ScriptInstanceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
