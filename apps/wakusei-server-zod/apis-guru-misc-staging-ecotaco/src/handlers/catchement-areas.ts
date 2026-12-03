import { os } from '@orpc/server'
import * as z from 'zod'

export const getCatchementAreas = os
  .route({
    method: 'GET',
    path: '/catchement_areas',
    tags: ['Catchement Areas'],
    summary: 'List all catchement areas',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatchementAreasId = os
  .route({
    method: 'GET',
    path: '/catchement_areas/{id}',
    tags: ['Catchement Areas'],
    summary: 'Get a Catchement Area',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
