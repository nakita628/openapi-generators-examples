import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'Get events',
    description: 'Endpoint to list events.',
    successDescription: 'Events',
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
            'group?': type({ id: 'string', name: 'string' }).describe('Event group details'),
            id: 'string',
            name: 'string',
          }).describe('Event details'),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvents = os
  .route({
    method: 'POST',
    path: '/events',
    tags: ['Events'],
    summary: 'Track event',
    description:
      'Endpoint used to track an event for a user or an account.\n\nThis endpoint is moved to [Track](#operation/trackEvent).',
    deprecated: true,
    successStatus: 201,
    successDescription: 'Object was created',
  })
  .input(
    type({
      identification: type({
        'account?': type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        'user?': type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Event identification requires a user, account or both'),
      'metadata?': type({ '[string]': 'string | boolean | number' }).describe(
        'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
      ),
      name: 'string',
      'triggeredAt?': type('string').describe(
        'If left blank this defaults to the current datetime',
      ),
    }).describe('Event for a user or an account'),
  )
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
