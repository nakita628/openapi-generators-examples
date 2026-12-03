import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DryRunResultSchema,
  JsonObjectSchema,
  ListActionsResponseSchema,
  ListTasksResponseSchema,
  ListTemplatingExtensionsResponseSchema,
  ScaffolderScaffoldOptionsSchema,
  SerializedTaskEventSchema,
  SerializedTaskSchema,
  TaskStatusSchema,
  TemplateParameterSchemaSchema,
} from '../components'

export const getV2TemplatesNamespaceKindNameParameterSchema = os
  .route({
    method: 'GET',
    path: '/v2/templates/{namespace}/{kind}/{name}/parameter-schema',
    tags: ['Templates'],
    description: 'Get template parameter schema.',
    successDescription: 'Ok',
  })
  .input(v.object({ namespace: v.string(), kind: v.string(), name: v.string() }))
  .output(TemplateParameterSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Actions = os
  .route({
    method: 'GET',
    path: '/v2/actions',
    tags: ['Actions'],
    description: 'Returns a list of all installed actions.',
    successDescription: 'Ok',
  })
  .output(ListActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Tasks = os
  .route({
    method: 'GET',
    path: '/v2/tasks',
    tags: ['Tasks'],
    description: 'Returns a list of tasks, filtering by ownership and/or status if given.',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      createdBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(ListTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Tasks = os
  .route({
    method: 'POST',
    path: '/v2/tasks',
    tags: ['Tasks'],
    description:
      'Executes the scaffolding of a component, given a template and its\nparameter values.',
    successStatus: 201,
  })
  .input(ScaffolderScaffoldOptionsSchema)
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TasksTaskId = os
  .route({
    method: 'GET',
    path: '/v2/tasks/{taskId}',
    tags: ['Tasks'],
    description: 'Get a task by ID.',
    successDescription: 'Ok',
  })
  .input(v.object({ taskId: v.string() }))
  .output(SerializedTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2TasksTaskIdCancel = os
  .route({
    method: 'POST',
    path: '/v2/tasks/{taskId}/cancel',
    tags: ['Tasks'],
    description: 'Sends a signal to a task broker to cancel the running task by taskId.',
    successDescription: 'Ok',
  })
  .input(v.object({ taskId: v.string() }))
  .output(v.partial(v.object({ status: TaskStatusSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2TasksTaskIdRetry = os
  .route({
    method: 'POST',
    path: '/v2/tasks/{taskId}/retry',
    tags: ['Tasks'],
    description: 'Starts the task again from the point where it failed.',
    successStatus: 201,
    successDescription: 'Ok',
  })
  .input(v.object({ taskId: v.string(), secrets: v.optional(v.record(v.string(), v.string())) }))
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TasksTaskIdEvents = os
  .route({
    method: 'GET',
    path: '/v2/tasks/{taskId}/events',
    tags: ['Tasks'],
    description: 'Get events for a task by ID.',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      taskId: v.string(),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(SerializedTaskEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DryRun = os
  .route({
    method: 'POST',
    path: '/v2/dry-run',
    tags: ['Templates'],
    description: 'Perform a dry-run of a template',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      template: v.object({}),
      values: JsonObjectSchema,
      secrets: v.optional(v.record(v.string(), v.string())),
      directoryContents: v.array(
        v.partial(v.object({ path: v.string(), base64Content: v.string() })),
      ),
    }),
  )
  .output(
    v.intersect([
      DryRunResultSchema,
      v.object({
        steps: v.array(
          v.pipe(
            v.looseObject({ id: v.string(), name: v.string(), action: v.string() }),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['id', 'name', 'action'].includes(key) || v.safeParse(v.any(), value).success,
              ),
            ),
          ),
        ),
        directoryContents: v.optional(
          v.array(
            v.object({
              path: v.string(),
              executable: v.optional(v.boolean()),
              base64Content: v.string(),
            }),
          ),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AutocompleteProviderResource = os
  .route({
    method: 'POST',
    path: '/v2/autocomplete/{provider}/{resource}',
    tags: ['Autocomplete providers'],
    description: 'Perform an autocomplete for the given provider and resource.',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      provider: v.string(),
      resource: v.string(),
      context: v.record(v.string(), v.string()),
      token: v.string(),
    }),
  )
  .output(
    v.object({ results: v.array(v.object({ title: v.optional(v.string()), id: v.string() })) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TemplatingExtensions = os
  .route({
    method: 'GET',
    path: '/v2/templating-extensions',
    tags: ['Templating extensions'],
    description: 'Returns a structure describing the available templating extensions.',
    successDescription: 'Ok',
  })
  .output(ListTemplatingExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
