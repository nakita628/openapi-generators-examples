import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'flows?': type(
        type({
          id: 'number',
          flow_id: 'number',
          summary: 'string',
          apps: 'string[]',
          approved: 'boolean',
          votes: 'number',
        }),
      ).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'flow?': OpenFlowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
