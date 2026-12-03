import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWimStatus = os
  .route({
    method: 'GET',
    path: '/wim/status',
    tags: ['WiM (Wechselprozesse im Messwesen Strom - Status API)'],
    summary: 'WiM Proess Informtion',
    description:
      'Access to status information of an existing metering change and allocation process.\n',
    successDescription: 'Success',
  })
  .input(type({ 'vid?': type('string') }))
  .output(
    type({
      'wim_started?': type('number.integer').describe('Starting time of process'),
      'wim_status?': type('string').describe('Latest Status'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
