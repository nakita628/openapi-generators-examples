import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
      with_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      automation: v.optional(v.string()),
    }),
  )
  .output(v.array(AutomationEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AutomationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
