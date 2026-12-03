import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChangeRequestSchema } from '../components'

export const getApiChangeRequests = os
  .route({
    method: 'GET',
    path: '/api/changeRequests',
    tags: ['🧩 Change requests'],
    summary: 'List all change requests',
    description: 'List all change requests',
    successDescription: 'Change requests information',
  })
  .output(
    type({
      action: type("'listChangeRequests'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
