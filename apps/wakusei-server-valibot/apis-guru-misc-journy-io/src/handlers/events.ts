import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.object({
        data: v.array(
          v.pipe(
            v.object({
              group: v.optional(
                v.pipe(
                  v.object({ id: v.string(), name: v.string() }),
                  v.description('Event group details'),
                ),
              ),
              id: v.string(),
              name: v.string(),
            }),
            v.description('Event details'),
          ),
        ),
      }),
    ]),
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
    v.pipe(
      v.object({
        identification: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                account: v.pipe(
                  v.pipe(
                    v.partial(
                      v.looseObject({
                        accountId: v.pipe(
                          v.string(),
                          v.description('Unique identifier for the account in your database'),
                        ),
                        domain: v.pipe(
                          v.string(),
                          v.description(
                            'The domain associated with the account (e.g. acme-inc.com)',
                          ),
                        ),
                      }),
                    ),
                    v.check((input) => Object.keys(input).length >= 1),
                  ),
                  v.description('Account identification requires an accountId, domain or both'),
                ),
                user: v.pipe(
                  v.pipe(
                    v.partial(
                      v.looseObject({
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('Email address of the user'),
                        ),
                        userId: v.pipe(
                          v.string(),
                          v.description('Unique identifier for the user in your database'),
                        ),
                      }),
                    ),
                    v.check((input) => Object.keys(input).length >= 1),
                  ),
                  v.description('User identification requires a userId, email or both'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('Event identification requires a user, account or both'),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.union([v.string(), v.boolean(), v.number()])),
            v.description(
              'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            ),
          ),
        ),
        name: v.string(),
        triggeredAt: v.optional(
          v.pipe(v.string(), v.description('If left blank this defaults to the current datetime')),
        ),
      }),
      v.description('Event for a user or an account'),
    ),
  )
  .output(
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.pipe(
        v.object({ message: v.string() }),
        v.description('The message specifies what is done'),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
