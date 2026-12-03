import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(ObservationHeadingSchema).array())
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      code: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      limit: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      offset: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      orderDirection: type('string'),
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      code: type('string'),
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      code: type('string'),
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(ObservationHeadingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
