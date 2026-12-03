import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
