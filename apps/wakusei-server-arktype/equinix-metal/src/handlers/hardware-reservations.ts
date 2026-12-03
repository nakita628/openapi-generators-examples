import { os } from '@orpc/server'
import { type } from 'arktype'
import { HardwareReservationSchema } from '../components'

export const getHardwareReservationsId = os
  .route({
    method: 'GET',
    path: '/hardware-reservations/{id}',
    tags: ['HardwareReservations'],
    summary: 'Retrieve a hardware reservation',
    description: 'Returns a single hardware reservation',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(HardwareReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHardwareReservationsIdActivate = os
  .route({
    method: 'POST',
    path: '/hardware-reservations/{id}/activate',
    tags: ['HardwareReservations'],
    summary: 'Activate a spare hardware reservation',
    description: 'Activate a spare hardware reservation',
    successStatus: 201,
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'description?': type('string'),
    }),
  )
  .output(HardwareReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHardwareReservationsIdMove = os
  .route({
    method: 'POST',
    path: '/hardware-reservations/{id}/move',
    tags: ['HardwareReservations'],
    summary: 'Move a hardware reservation',
    description: 'Move a hardware reservation to another project',
    successStatus: 201,
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'project_id?': type('string.uuid'),
    }),
  )
  .output(HardwareReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
