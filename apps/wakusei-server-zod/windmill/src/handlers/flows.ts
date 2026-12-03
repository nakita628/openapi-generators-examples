import { os } from '@orpc/server'
import * as z from 'zod'
import { OpenFlowSchema } from '../components'

export const getFlowsHubList = os
  .route({
    method: 'GET',
    path: '/flows/hub/list',
    tags: ['flow'],
    summary: 'list all hub flows',
    successDescription: 'hub flows list',
  })
  .output(
    z.object({
      flows: z
        .array(
          z.object({
            id: z.number(),
            flow_id: z.number(),
            summary: z.string(),
            apps: z.array(z.string()),
            approved: z.boolean(),
            votes: z.number(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsHubGetId = os
  .route({
    method: 'GET',
    path: '/flows/hub/get/{id}',
    tags: ['flow'],
    summary: 'get hub flow by id',
    successDescription: 'flow',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ flow: OpenFlowSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
