import { os } from '@orpc/server'
import * as v from 'valibot'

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
                  v.description('Property group details'),
                ),
              ),
              isComputed: v.boolean(),
              label: v.string(),
              name: v.string(),
            }),
            v.description('Properties details'),
          ),
        ),
      }),
    ]),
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
                  v.description('Property group details'),
                ),
              ),
              isComputed: v.boolean(),
              label: v.string(),
              name: v.string(),
            }),
            v.description('Properties details'),
          ),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
