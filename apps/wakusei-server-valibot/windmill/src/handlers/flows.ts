import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        flows: v.array(
          v.object({
            id: v.number(),
            flow_id: v.number(),
            summary: v.string(),
            apps: v.array(v.string()),
            approved: v.boolean(),
            votes: v.number(),
          }),
        ),
      }),
    ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ flow: OpenFlowSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
