import { os } from '@orpc/server'
import * as z from 'zod'
import { AutomationRunEntitySchema } from '../components'

export const getAutomationRuns = os
  .route({
    method: 'GET',
    path: '/automation_runs',
    tags: ['automation_runs'],
    summary: 'List Automation Runs',
    description: 'List Automation Runs',
    successDescription: 'A list of AutomationRuns objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
      automation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(AutomationRunEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationRunsId = os
  .route({
    method: 'GET',
    path: '/automation_runs/{id}',
    tags: ['automation_runs'],
    summary: 'Show Automation Run',
    description: 'Show Automation Run',
    successDescription: 'The AutomationRuns object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AutomationRunEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
