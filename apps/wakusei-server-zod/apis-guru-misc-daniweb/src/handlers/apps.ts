import { os } from '@orpc/server'
import * as z from 'zod'
import { EndpointGetAppsIDSchema, EndpointGetAppsSchema } from '../components'

export const getApps = os
  .route({
    method: 'GET',
    path: '/apps',
    tags: ['apps'],
    description: 'Fetch all Daniapps that are currently in production mode.',
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(50),
        )
        .exactOptional(),
    }),
  )
  .output(EndpointGetAppsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsID = os
  .route({
    method: 'GET',
    path: '/apps/{ID}',
    tags: ['apps'],
    description: 'Fetch an array of Daniapps that are currently in production mode.',
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      ),
    }),
  )
  .output(EndpointGetAppsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
