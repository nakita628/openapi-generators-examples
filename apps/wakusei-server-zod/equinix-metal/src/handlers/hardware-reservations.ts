import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      description: z.string().exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      project_id: z.uuid().exactOptional(),
    }),
  )
  .output(HardwareReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
