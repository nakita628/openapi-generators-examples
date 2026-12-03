import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetaSchema, SimulationTypeSchema } from '../components'

export const getSimulationTypes = os
  .route({
    method: 'GET',
    path: '/simulation-types',
    tags: ['Simulation types'],
    summary: 'List simulation types',
    description:
      'Returns a list of simulation types (events and scenarios) that you can choose from when creating simulations.',
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: v.array(SimulationTypeSchema), meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
