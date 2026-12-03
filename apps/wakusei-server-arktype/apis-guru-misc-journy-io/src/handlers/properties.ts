import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPropertiesAccounts = os
  .route({
    method: 'GET',
    path: '/properties/accounts',
    tags: ['Properties'],
    summary: 'Get account properties',
    description: 'Endpoint to list account properties.',
    successDescription: 'Account Properties',
  })
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(
      type({
        data: type(
          type({
            'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
            isComputed: 'boolean',
            label: 'string',
            name: 'string',
          }).describe('Properties details'),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertiesUsers = os
  .route({
    method: 'GET',
    path: '/properties/users',
    tags: ['Properties'],
    summary: 'Get user properties',
    description: 'Endpoint to list user properties.',
    successDescription: 'User Properties',
  })
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(
      type({
        data: type(
          type({
            'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
            isComputed: 'boolean',
            label: 'string',
            name: 'string',
          }).describe('Properties details'),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
