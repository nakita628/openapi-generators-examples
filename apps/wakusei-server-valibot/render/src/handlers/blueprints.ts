import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(BlueprintWithCursorSchema))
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
    v.object({
      valid: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
        ),
      ),
      errors: v.optional(
        v.pipe(
          v.array(
            v.object({
              path: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The path to the field with the error (e.g., `services[0].plan`)'),
                ),
              ),
              error: v.pipe(v.string(), v.description('The error message')),
              line: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The line number in the YAML file (1-indexed)'),
                ),
              ),
              column: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The column number in the YAML file (1-indexed)'),
                ),
              ),
            }),
          ),
          v.description('A list of validation errors. Only present if `valid` is `false`.'),
        ),
      ),
      plan: v.optional(
        v.pipe(
          v.partial(
            v.object({
              services: v.pipe(
                v.array(v.string()),
                v.description(
                  'The names of services that would be created as part of the Blueprint.',
                ),
              ),
              databases: v.pipe(
                v.array(v.string()),
                v.description(
                  'The names of Render Postgres databases that would be created as part of the Blueprint.',
                ),
              ),
              keyValue: v.pipe(
                v.array(v.string()),
                v.description(
                  'The names of Render Key Value instances that would be created as part of the Blueprint.',
                ),
              ),
              envGroups: v.pipe(
                v.array(v.string()),
                v.description(
                  'The names of environment groups that would be created as part of the Blueprint.',
                ),
              ),
              workflows: v.pipe(
                v.array(v.string()),
                v.description(
                  'The names of workflows that would be created as part of the Blueprint.',
                ),
              ),
              totalActions: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
                ),
              ),
            }),
          ),
          v.description(
            'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
          ),
        ),
      ),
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
    v.object({
      blueprintId: v.pipe(
        v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      ),
    }),
  )
  .output(
    v.object({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: v.pipe(v.string(), v.description('ID of the workspace that owns this Blueprint.')),
      name: v.string(),
      status: v.pipe(
        v.picklist(['created', 'paused', 'in_sync', 'syncing', 'error']),
        v.description('A Blueprint has status `created` until its first Sync is approved.'),
      ),
      autoSync: v.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      ),
      repo: v.string(),
      branch: v.string(),
      path: v.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      ),
      lastSync: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      resources: v.array(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.pipe(
            v.picklist([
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
            ]),
            v.description('type of the resource (ex. web_service or postgres)'),
          ),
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
    v.object({
      blueprintId: v.pipe(
        v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      ),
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
    v.object({
      blueprintId: v.pipe(
        v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      ),
      name: v.optional(v.string()),
      autoSync: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
          ),
        ),
      ),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description('Path to the Blueprint file in the repository'),
          v.metadata({ examples: ['render.yaml'] }),
        ),
      ),
      branch: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: v.pipe(v.string(), v.description('ID of the workspace that owns this Blueprint.')),
      name: v.string(),
      status: v.lazy(
        () =>
          Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      ),
      autoSync: v.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      ),
      repo: v.string(),
      branch: v.string(),
      path: v.lazy(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      ),
      lastSync: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(SyncWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
