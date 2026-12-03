import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(BlueprintWithCursorSchema).array())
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
    type({
      valid: type('boolean').describe(
        'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
      ),
      'errors?': type(
        type({
          'path?': type('string').describe(
            'The path to the field with the error (e.g., `services[0].plan`)',
          ),
          error: type('string').describe('The error message'),
          'line?': type('number.integer').describe('The line number in the YAML file (1-indexed)'),
          'column?': type('number.integer').describe(
            'The column number in the YAML file (1-indexed)',
          ),
        }),
      )
        .array()
        .describe('A list of validation errors. Only present if `valid` is `false`.'),
      'plan?': type({
        'services?': type('string[]').describe(
          'The names of services that would be created as part of the Blueprint.',
        ),
        'databases?': type('string[]').describe(
          'The names of Render Postgres databases that would be created as part of the Blueprint.',
        ),
        'keyValue?': type('string[]').describe(
          'The names of Render Key Value instances that would be created as part of the Blueprint.',
        ),
        'envGroups?': type('string[]').describe(
          'The names of environment groups that would be created as part of the Blueprint.',
        ),
        'workflows?': type('string[]').describe(
          'The names of workflows that would be created as part of the Blueprint.',
        ),
        'totalActions?': type('number.integer').describe(
          'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
        ),
      }).describe(
        'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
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
  .input(type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) }))
  .output(
    type({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
      name: 'string',
      status: type("'created' | 'paused' | 'in_sync' | 'syncing' | 'error'").describe(
        'A Blueprint has status `created` until its first Sync is approved.',
      ),
      autoSync:
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      repo: 'string',
      branch: 'string',
      path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      'lastSync?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      resources: type(
        type({
          id: 'string',
          name: 'string',
          type: type(
            "'static_site' | 'web_service' | 'private_service' | 'background_worker' | 'cron_job' | 'redis' | 'key_value' | 'postgres' | 'environment_group' | 'build_source' | 'workflow'",
          ).describe('type of the resource (ex. web_service or postgres)'),
        }),
      ).array(),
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
  .input(type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) }))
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
    type({
      blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/),
      'name?': type('string'),
      'autoSync?': type('boolean').describe(
        'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
      ),
      'path?': type('string').describe('Path to the Blueprint file in the repository'),
      'branch?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
        ),
    }),
  )
  .output(
    type({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
      name: 'string',
      status:
        Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      autoSync:
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      repo: 'string',
      branch: 'string',
      path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      'lastSync?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(SyncWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
