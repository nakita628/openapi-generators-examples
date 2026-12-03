import { os } from '@orpc/server'
import * as v from 'valibot'

export const getIconsSetTimeOfDayFirst = os
  .route({
    method: 'GET',
    path: '/icons/{set}/{timeOfDay}/{first}',
    description: 'Returns a forecast icon. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  })
  .input(
    v.object({
      set: v.string(),
      timeOfDay: v.string(),
      first: v.string(),
      size: v.optional(
        v.union([
          v.picklist(['small', 'medium', 'large']),
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(10),
            v.maxValue(500),
          ),
        ]),
      ),
      fontsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2),
          v.maxValue(24),
        ),
      ),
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
    v.object({
      set: v.string(),
      timeOfDay: v.string(),
      first: v.string(),
      second: v.string(),
      size: v.optional(
        v.union([
          v.picklist(['small', 'medium', 'large']),
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(10),
            v.maxValue(500),
          ),
        ]),
      ),
      fontsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2),
          v.maxValue(24),
        ),
      ),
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
