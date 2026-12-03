import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(ObservationHeadingSchema))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      code: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      limit: z.coerce.bigint().pipe(z.int64()),
      offset: z.coerce.bigint().pipe(z.int64()),
      orderDirection: z.string(),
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdObservationsCodePatiententered = os
  .route({
    method: 'GET',
    path: '/user/{userId}/observations/{code}/patiententered',
    tags: ['observation-controller'],
    summary: 'Get patient entered Observations of a Certain Type For a User',
    description: 'Given a User ID and observation code, retrieve patient entered observations.',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(ObservationHeadingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
