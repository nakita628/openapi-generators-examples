import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointGetAudiencesIDSchema,
  EndpointGetAudiencesSchema,
  EndpointPostAudiencesIDMembershipsSchema,
} from '../components'

export const getAudiences = os
  .route({
    method: 'GET',
    path: '/audiences',
    tags: ['audiences'],
    description:
      "Fetch all Daniapp audience segments that comprise the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(EndpointGetAudiencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAudiencesID = os
  .route({
    method: 'GET',
    path: '/audiences/{ID}',
    tags: ['audiences'],
    description:
      "Fetch an array of Daniapp audience segments that comprise the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.maxLength(100),
      ),
    }),
  )
  .output(EndpointGetAudiencesIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudiencesIDMemberships = os
  .route({
    method: 'POST',
    path: '/audiences/{ID}/memberships',
    tags: ['audiences'],
    description:
      "Create a membership record for the OAuth'ed end-user based on the current audience segment/bubble combination.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(EndpointPostAudiencesIDMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
