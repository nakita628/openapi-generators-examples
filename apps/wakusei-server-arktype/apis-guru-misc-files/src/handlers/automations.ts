import { os } from '@orpc/server'
import { type } from 'arktype'
import { AutomationEntitySchema } from '../components'

export const getAutomations = os
  .route({
    method: 'GET',
    path: '/automations',
    tags: ['automations'],
    summary: 'List Automations',
    description: 'List Automations',
    successDescription: 'A list of Automations objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'automation?': type('string'),
    }),
  )
  .output(type(AutomationEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomations = os
  .route({
    method: 'POST',
    path: '/automations',
    tags: ['automations'],
    summary: 'Create Automation',
    description: 'Create Automation',
    successStatus: 201,
    successDescription: 'The Automations object.',
  })
  .output(AutomationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsId = os
  .route({
    method: 'GET',
    path: '/automations/{id}',
    tags: ['automations'],
    summary: 'Show Automation',
    description: 'Show Automation',
    successDescription: 'The Automations object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(AutomationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsId = os
  .route({
    method: 'DELETE',
    path: '/automations/{id}',
    tags: ['automations'],
    summary: 'Delete Automation',
    description: 'Delete Automation',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAutomationsId = os
  .route({
    method: 'PATCH',
    path: '/automations/{id}',
    tags: ['automations'],
    summary: 'Update Automation',
    description: 'Update Automation',
    successDescription: 'The Automations object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(AutomationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
