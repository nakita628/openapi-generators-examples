import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      with_deleted: z.stringbool().exactOptional(),
      automation: z.string().exactOptional(),
    }),
  )
  .output(z.array(AutomationEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AutomationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
