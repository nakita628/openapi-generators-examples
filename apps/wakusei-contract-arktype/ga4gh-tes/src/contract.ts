import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesServiceInfoSchema,
  TesStateSchema,
  TesTaskSchema,
} from './components'

export const contract = {
  getServiceInfo: oc
    .route({
      method: 'GET',
      path: '/service-info',
      tags: ['TaskService'],
      summary: 'GetServiceInfo',
      description:
        'Provides information about the service, this structure is based on the\nstandardized GA4GH service info structure. In addition, this endpoint\nwill also provide information about customized storage endpoints offered\nby the TES server.',
    })
    .output(TesServiceInfoSchema),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['TaskService'],
      summary: 'ListTasks',
      description:
        'List tasks tracked by the TES server. This includes queued, active and completed tasks.\nHow long completed tasks are stored by the system may be dependent on the underlying\nimplementation.',
    })
    .input(
      type({
        'name_prefix?': type('string'),
        'state?': TesStateSchema,
        'tag_key?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tag_value?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': type('string'),
        'view?': type("'MINIMAL' | 'BASIC' | 'FULL'"),
      }),
    )
    .output(TesListTasksResponseSchema),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['TaskService'],
      summary: 'CreateTask',
      description:
        'Create a new task. The user provides a Task document, which the server\nuses as a basis and adds additional fields.',
    })
    .input(TesTaskSchema)
    .output(TesCreateTaskResponseSchema),
  getTasksId: oc
    .route({
      method: 'GET',
      path: '/tasks/{id}',
      tags: ['TaskService'],
      summary: 'GetTask',
      description: 'Get a single task, based on providing the exact task ID string.',
    })
    .input(type({ id: type('string'), 'view?': type("'MINIMAL' | 'BASIC' | 'FULL'") }))
    .output(TesTaskSchema),
  postTasksIdCancel: oc
    .route({
      method: 'POST',
      path: '/tasks/{id}:cancel',
      tags: ['TaskService'],
      summary: 'CancelTask',
      description: 'Cancel a task based on providing an exact task ID.',
    })
    .input(type({ id: type('string') }))
    .output(TesCancelTaskResponseSchema),
}
