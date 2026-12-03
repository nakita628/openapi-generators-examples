import { os } from '@orpc/server'
import * as z from 'zod'
import { PositionSchema } from '../components'

export const getPositions = os
  .route({
    method: 'GET',
    path: '/positions',
    tags: ['Positions'],
    summary: 'Fetches a list of Positions',
    description:
      "We strongly recommend using [Traccar WebSocket API](https://www.traccar.org/traccar-api/) instead of periodically polling positions endpoint. Without any params, it returns a list of last known positions for all the user's Devices. _from_ and _to_ fields are not required with _id_.",
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PositionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
