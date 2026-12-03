import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ namespace: z.string(), kind: z.string(), name: z.string() }))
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
    z.object({
      createdBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
  .output(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TasksTaskId = os
  .route({
    method: 'GET',
    path: '/v2/tasks/{taskId}',
    tags: ['Tasks'],
    description: 'Get a task by ID.',
    successDescription: 'Ok',
  })
  .input(z.object({ taskId: z.string() }))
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
  .input(z.object({ taskId: z.string() }))
  .output(z.object({ status: TaskStatusSchema.exactOptional() }))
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
  .input(
    z.object({ taskId: z.string(), secrets: z.record(z.string(), z.string()).exactOptional() }),
  )
  .output(z.object({ id: z.string() }))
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
    z.object({
      taskId: z.string(),
      after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SerializedTaskEventSchema))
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
    z.object({
      template: z.object({}),
      values: JsonObjectSchema,
      secrets: z.record(z.string(), z.string()).exactOptional(),
      directoryContents: z.array(
        z.object({ path: z.string().exactOptional(), base64Content: z.string().exactOptional() }),
      ),
    }),
  )
  .output(
    z.intersection(
      DryRunResultSchema,
      z.object({
        steps: z.array(
          z
            .looseObject({ id: z.string(), name: z.string(), action: z.string() })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) =>
                  ['id', 'name', 'action'].includes(key) || z.any().safeParse(value).success,
              ),
            ),
        ),
        directoryContents: z
          .array(
            z.object({
              path: z.string(),
              executable: z.boolean().exactOptional(),
              base64Content: z.string(),
            }),
          )
          .exactOptional(),
      }),
    ),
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
    z.object({
      provider: z.string(),
      resource: z.string(),
      context: z.record(z.string(), z.string()),
      token: z.string(),
    }),
  )
  .output(
    z.object({ results: z.array(z.object({ title: z.string().exactOptional(), id: z.string() })) }),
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
