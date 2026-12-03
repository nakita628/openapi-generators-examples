import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ vid: z.string().exactOptional() }))
  .output(
    z.object({
      wim_started: z
        .int()
        .meta({ description: 'Starting time of process', examples: [1615914297977] })
        .exactOptional(),
      wim_status: z
        .string()
        .meta({ description: 'Latest Status', examples: ['Erfolgreiche Prüfung'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
