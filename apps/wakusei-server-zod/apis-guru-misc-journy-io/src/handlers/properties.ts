import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.intersection(
      z
        .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
        .meta({
          description:
            'The basic response containing the unique ID of the request and the response status',
        }),
      z.object({
        data: z.array(
          z
            .object({
              group: z
                .object({ id: z.string(), name: z.string() })
                .meta({ description: 'Property group details' })
                .exactOptional(),
              isComputed: z.boolean(),
              label: z.string(),
              name: z.string(),
            })
            .meta({ description: 'Properties details' }),
        ),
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
    z.intersection(
      z
        .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
        .meta({
          description:
            'The basic response containing the unique ID of the request and the response status',
        }),
      z.object({
        data: z.array(
          z
            .object({
              group: z
                .object({ id: z.string(), name: z.string() })
                .meta({ description: 'Property group details' })
                .exactOptional(),
              isComputed: z.boolean(),
              label: z.string(),
              name: z.string(),
            })
            .meta({ description: 'Properties details' }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
