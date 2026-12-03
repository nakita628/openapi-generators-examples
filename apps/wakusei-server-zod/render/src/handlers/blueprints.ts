import { os } from '@orpc/server'
import * as z from 'zod'
import { BlueprintWithCursorSchema, SyncWithCursorSchema } from '../components'

export const getBlueprints = os
  .route({
    method: 'GET',
    path: '/blueprints',
    tags: ['Blueprints'],
    summary: 'List Blueprints',
    description:
      'List Blueprints for the specified workspaces. If no workspaces are provided, returns all Blueprints the API key has access to.\n',
  })
  .input(
    z.object({
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(BlueprintWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlueprintsValidate = os
  .route({
    method: 'POST',
    path: '/blueprints/validate',
    tags: ['Blueprints'],
    summary: 'Validate Blueprint',
    description:
      'Validate a `render.yaml` Blueprint file without creating or modifying any resources. This endpoint checks the syntax and structure of the Blueprint, validates that all required fields are present, and returns a plan indicating the resources that would be created.\n\nRequests to this endpoint use `Content-Type: multipart/form-data`. The request body (including the Blueprint file) cannot exceed 10MB in size.\n',
    successDescription: 'Validation complete',
  })
  .output(
    z.object({
      valid: z
        .boolean()
        .meta({
          description:
            'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
        }),
      errors: z
        .array(
          z.object({
            path: z
              .string()
              .meta({
                description: 'The path to the field with the error (e.g., `services[0].plan`)',
              })
              .exactOptional(),
            error: z.string().meta({ description: 'The error message' }),
            line: z
              .int()
              .meta({ description: 'The line number in the YAML file (1-indexed)' })
              .exactOptional(),
            column: z
              .int()
              .meta({ description: 'The column number in the YAML file (1-indexed)' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'A list of validation errors. Only present if `valid` is `false`.' })
        .exactOptional(),
      plan: z
        .object({
          services: z
            .array(z.string())
            .meta({
              description: 'The names of services that would be created as part of the Blueprint.',
            })
            .exactOptional(),
          databases: z
            .array(z.string())
            .meta({
              description:
                'The names of Render Postgres databases that would be created as part of the Blueprint.',
            })
            .exactOptional(),
          keyValue: z
            .array(z.string())
            .meta({
              description:
                'The names of Render Key Value instances that would be created as part of the Blueprint.',
            })
            .exactOptional(),
          envGroups: z
            .array(z.string())
            .meta({
              description:
                'The names of environment groups that would be created as part of the Blueprint.',
            })
            .exactOptional(),
          workflows: z
            .array(z.string())
            .meta({
              description: 'The names of workflows that would be created as part of the Blueprint.',
            })
            .exactOptional(),
          totalActions: z
            .int()
            .meta({
              description:
                'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlueprintsBlueprintId = os
  .route({
    method: 'GET',
    path: '/blueprints/{blueprintId}',
    tags: ['Blueprints'],
    summary: 'Retrieve Blueprint',
    description: 'Retrieve the Blueprint with the provided ID.\n',
  })
  .input(
    z.object({
      blueprintId: z
        .string()
        .regex(/^exs-[0-9a-z]{20}$/)
        .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
    }),
  )
  .output(
    z.object({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
      name: z.string(),
      status: z
        .enum(['created', 'paused', 'in_sync', 'syncing', 'error'])
        .meta({
          description: 'A Blueprint has status `created` until its first Sync is approved.',
        }),
      autoSync: z.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      ),
      repo: z.string(),
      branch: z.string(),
      path: z.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      ),
      lastSync: z.iso.datetime({ offset: true }).exactOptional(),
      resources: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          type: z
            .enum([
              'static_site',
              'web_service',
              'private_service',
              'background_worker',
              'cron_job',
              'redis',
              'key_value',
              'postgres',
              'environment_group',
              'build_source',
              'workflow',
            ])
            .meta({ description: 'type of the resource (ex. web_service or postgres)' }),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBlueprintsBlueprintId = os
  .route({
    method: 'DELETE',
    path: '/blueprints/{blueprintId}',
    tags: ['Blueprints'],
    summary: 'Disconnect Blueprint',
    description:
      'Disconnect the Blueprint with the provided ID.\n\nDisconnecting a Blueprint stops automatic resource syncing via the associated `render.yaml` file. It does not _delete_ any services or other resources that were managed by the blueprint.\n',
    successStatus: 204,
    successDescription: 'Blueprint disconnected',
  })
  .input(
    z.object({
      blueprintId: z
        .string()
        .regex(/^exs-[0-9a-z]{20}$/)
        .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBlueprintsBlueprintId = os
  .route({
    method: 'PATCH',
    path: '/blueprints/{blueprintId}',
    tags: ['Blueprints'],
    summary: 'Update Blueprint',
    description: 'Update the Blueprint with the provided ID.\n',
    successDescription: 'Updated',
  })
  .input(
    z.object({
      blueprintId: z
        .string()
        .regex(/^exs-[0-9a-z]{20}$/)
        .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      name: z.string().exactOptional(),
      autoSync: z
        .boolean()
        .meta({
          description:
            'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
        })
        .exactOptional(),
      path: z
        .string()
        .meta({
          description: 'Path to the Blueprint file in the repository',
          examples: ['render.yaml'],
        })
        .exactOptional(),
      branch: z
        .string()
        .min(1)
        .meta({
          description:
            'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
      name: z.string(),
      status: z.lazy(
        () =>
          Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      ),
      autoSync: z.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      ),
      repo: z.string(),
      branch: z.string(),
      path: z.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      ),
      lastSync: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlueprintsBlueprintIdSyncs = os
  .route({
    method: 'GET',
    path: '/blueprints/{blueprintId}/syncs',
    tags: ['Blueprints'],
    summary: 'List Blueprint syncs',
    description:
      'List syncs for the Blueprint with the provided ID.\nSyncs that are planned but not yet approved (in the `created` state) are not included.\n',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(SyncWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
