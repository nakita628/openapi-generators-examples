import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ vid: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        wim_started: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting time of process'),
          v.metadata({ examples: [1615914297977] }),
        ),
        wim_status: v.pipe(
          v.string(),
          v.description('Latest Status'),
          v.metadata({ examples: ['Erfolgreiche Prüfung'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
