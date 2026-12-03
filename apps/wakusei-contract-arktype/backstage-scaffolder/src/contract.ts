import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getV2TemplatesNamespaceKindNameParameterSchema: oc
    .route({
      method: 'GET',
      path: '/v2/templates/{namespace}/{kind}/{name}/parameter-schema',
      tags: ['Templates'],
      description: 'Get template parameter schema.',
      successDescription: 'Ok',
    })
    .input(type({ namespace: type('string'), kind: type('string'), name: type('string') }))
    .output(TemplateParameterSchemaSchema),
  getV2Actions: oc
    .route({
      method: 'GET',
      path: '/v2/actions',
      tags: ['Actions'],
      description: 'Returns a list of all installed actions.',
      successDescription: 'Ok',
    })
    .output(ListActionsResponseSchema),
  getV2Tasks: oc
    .route({
      method: 'GET',
      path: '/v2/tasks',
      tags: ['Tasks'],
      description: 'Returns a list of tasks, filtering by ownership and/or status if given.',
      successDescription: 'Ok',
    })
    .input(
      type({
        'createdBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(ListTasksResponseSchema),
  postV2Tasks: oc
    .route({
      method: 'POST',
      path: '/v2/tasks',
      tags: ['Tasks'],
      description:
        'Executes the scaffolding of a component, given a template and its\nparameter values.',
      successStatus: 201,
    })
    .input(ScaffolderScaffoldOptionsSchema)
    .output(type({ id: 'string' })),
  getV2TasksTaskId: oc
    .route({
      method: 'GET',
      path: '/v2/tasks/{taskId}',
      tags: ['Tasks'],
      description: 'Get a task by ID.',
      successDescription: 'Ok',
    })
    .input(type({ taskId: type('string') }))
    .output(SerializedTaskSchema),
  postV2TasksTaskIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/tasks/{taskId}/cancel',
      tags: ['Tasks'],
      description: 'Sends a signal to a task broker to cancel the running task by taskId.',
      successDescription: 'Ok',
    })
    .input(type({ taskId: type('string') }))
    .output(type({ 'status?': TaskStatusSchema })),
  postV2TasksTaskIdRetry: oc
    .route({
      method: 'POST',
      path: '/v2/tasks/{taskId}/retry',
      tags: ['Tasks'],
      description: 'Starts the task again from the point where it failed.',
      successStatus: 201,
      successDescription: 'Ok',
    })
    .input(type({ taskId: type('string'), 'secrets?': type({ '[string]': 'string' }) }))
    .output(type({ id: 'string' })),
  getV2TasksTaskIdEvents: oc
    .route({
      method: 'GET',
      path: '/v2/tasks/{taskId}/events',
      tags: ['Tasks'],
      description: 'Get events for a task by ID.',
      successDescription: 'Ok',
    })
    .input(
      type({
        taskId: type('string'),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(SerializedTaskEventSchema).array()),
  postV2DryRun: oc
    .route({
      method: 'POST',
      path: '/v2/dry-run',
      tags: ['Templates'],
      description: 'Perform a dry-run of a template',
      successDescription: 'Ok',
    })
    .input(
      type({
        template: type({}),
        values: JsonObjectSchema,
        'secrets?': type({ '[string]': 'string' }),
        directoryContents: type(type({ 'path?': 'string', 'base64Content?': 'string' })).array(),
      }),
    )
    .output(
      type(DryRunResultSchema).and(
        type({
          steps: type(
            type({ id: 'string', name: 'string', action: 'string' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) =>
                  ['id', 'name', 'action'].includes(key) || type('unknown').allows(value),
              ),
            ),
          ).array(),
          'directoryContents?': type(
            type({ path: 'string', 'executable?': 'boolean', base64Content: 'string' }),
          ).array(),
        }),
      ),
    ),
  postV2AutocompleteProviderResource: oc
    .route({
      method: 'POST',
      path: '/v2/autocomplete/{provider}/{resource}',
      tags: ['Autocomplete providers'],
      description: 'Perform an autocomplete for the given provider and resource.',
      successDescription: 'Ok',
    })
    .input(
      type({
        provider: type('string'),
        resource: type('string'),
        context: type({ '[string]': 'string' }),
        token: type('string'),
      }),
    )
    .output(type({ results: type(type({ 'title?': 'string', id: 'string' })).array() })),
  getV2TemplatingExtensions: oc
    .route({
      method: 'GET',
      path: '/v2/templating-extensions',
      tags: ['Templating extensions'],
      description: 'Returns a structure describing the available templating extensions.',
      successDescription: 'Ok',
    })
    .output(ListTemplatingExtensionsResponseSchema),
}
