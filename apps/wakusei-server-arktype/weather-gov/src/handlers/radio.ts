import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRadio = os
  .route({
    method: 'GET',
    path: '/radio',
    description: 'Returns a collection of transmitters',
    successDescription: 'success',
  })
  .input(type({ 'cursor?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadioCallSign = os
  .route({
    method: 'GET',
    path: '/radio/{callSign}',
    description: 'Returns a single transmitter',
    successDescription: 'success',
  })
  .input(type({ callSign: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadioCallSignBroadcast = os
  .route({
    method: 'GET',
    path: '/radio/{callSign}/broadcast',
    description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
    successDescription: 'success',
  })
  .input(type({ callSign: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
