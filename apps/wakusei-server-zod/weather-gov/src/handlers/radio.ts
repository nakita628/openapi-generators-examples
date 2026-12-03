import { os } from '@orpc/server'
import * as z from 'zod'

export const getRadio = os
  .route({
    method: 'GET',
    path: '/radio',
    description: 'Returns a collection of transmitters',
    successDescription: 'success',
  })
  .input(z.object({ cursor: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadioCallSign = os
  .route({
    method: 'GET',
    path: '/radio/{callSign}',
    description: 'Returns a single transmitter',
    successDescription: 'success',
  })
  .input(z.object({ callSign: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadioCallSignBroadcast = os
  .route({
    method: 'GET',
    path: '/radio/{callSign}/broadcast',
    description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
    successDescription: 'success',
  })
  .input(z.object({ callSign: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
