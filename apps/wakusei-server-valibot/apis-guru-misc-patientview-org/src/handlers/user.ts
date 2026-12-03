import { os } from '@orpc/server'
import * as v from 'valibot'
import { ObservationHeadingSchema } from '../components'

export const getUserUserIdAvailableobservationheadings = os
  .route({
    method: 'GET',
    path: '/user/{userId}/availableobservationheadings',
    tags: ['observation-heading-controller'],
    summary: 'Get Available Observations Types For a User',
    description:
      'Given a User ID retrieve a list of available observation types for that user (where they have observation data).',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(ObservationHeadingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdObservations = os
  .route({
    method: 'GET',
    path: '/user/{userId}/observations',
    tags: ['observation-controller'],
    summary: 'Get Observations of Multiple Types For a User',
    description: 'Given a User ID and search parameters, retrieve a page of observations.',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      code: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      orderDirection: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdObservationsCode = os
  .route({
    method: 'GET',
    path: '/user/{userId}/observations/{code}',
    tags: ['observation-controller'],
    summary: 'Get Observations of a Certain Type For a User',
    description: 'Given a User ID and observation code, retrieve all observations.',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      code: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdObservationsCodePatiententered = os
  .route({
    method: 'GET',
    path: '/user/{userId}/observations/{code}/patiententered',
    tags: ['observation-controller'],
    summary: 'Get patient entered Observations of a Certain Type For a User',
    description: 'Given a User ID and observation code, retrieve patient entered observations.',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      code: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdPatiententeredobservationheadings = os
  .route({
    method: 'GET',
    path: '/user/{userId}/patiententeredobservationheadings',
    tags: ['observation-heading-controller'],
    summary: 'Get Available Patient Entered Observations Types For a User',
    description:
      'Given a User ID retrieve a list of available observation types for that user (where they have patient entered observation data).',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(ObservationHeadingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
