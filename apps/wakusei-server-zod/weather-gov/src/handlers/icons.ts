import { os } from '@orpc/server'
import * as z from 'zod'

export const getIconsSetTimeOfDayFirst = os
  .route({
    method: 'GET',
    path: '/icons/{set}/{timeOfDay}/{first}',
    description: 'Returns a forecast icon. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  })
  .input(
    z.object({
      set: z.string(),
      timeOfDay: z.string(),
      first: z.string(),
      size: z
        .union([
          z.enum(['small', 'medium', 'large']),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(500),
          ),
        ])
        .exactOptional(),
      fontsize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2).max(24),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIconsSetTimeOfDayFirstSecond = os
  .route({
    method: 'GET',
    path: '/icons/{set}/{timeOfDay}/{first}/{second}',
    description: 'Returns a forecast icon. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  })
  .input(
    z.object({
      set: z.string(),
      timeOfDay: z.string(),
      first: z.string(),
      second: z.string(),
      size: z
        .union([
          z.enum(['small', 'medium', 'large']),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(500),
          ),
        ])
        .exactOptional(),
      fontsize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2).max(24),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIcons = os
  .route({
    method: 'GET',
    path: '/icons',
    description:
      'Returns a list of icon codes and textual descriptions. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
