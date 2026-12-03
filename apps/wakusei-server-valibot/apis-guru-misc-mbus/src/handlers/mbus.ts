import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddressSchema,
  BaudrateSchema,
  DeviceSchema,
  HatSchema,
  MaxframesSchema,
} from '../components'

export const getMbusApi = os
  .route({ method: 'GET', path: '/mbus/api', description: 'Returns this API specification' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMbusGetDeviceBaudrateAddress = os
  .route({
    method: 'POST',
    path: '/mbus/get/{device}/{baudrate}/{address}',
    description: 'Gets data from the slave identified by {address}',
  })
  .input(v.object({ device: DeviceSchema, baudrate: BaudrateSchema, address: AddressSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMbusGetMultiDeviceBaudrateAddressMaxframes = os
  .route({
    method: 'POST',
    path: '/mbus/getMulti/{device}/{baudrate}/{address}/{maxframes}',
    description:
      'Gets data from the slave identified by {address}, and supports multiple responses from the slave',
  })
  .input(
    v.object({
      device: DeviceSchema,
      baudrate: BaudrateSchema,
      address: AddressSchema,
      maxframes: MaxframesSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMbusHat = os
  .route({ method: 'GET', path: '/mbus/hat', description: 'Gets Raspberry Pi Hat information' })
  .output(HatSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMbusHatOff = os
  .route({ method: 'POST', path: '/mbus/hat/off', description: 'Turns off power to the M-Bus' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMbusHatOn = os
  .route({ method: 'POST', path: '/mbus/hat/on', description: 'Turns on power to the M-Bus' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMbusScanDeviceBaudrate = os
  .route({
    method: 'POST',
    path: '/mbus/scan/{device}/{baudrate}',
    description: 'Scan the specified device for slaves',
  })
  .input(v.object({ device: DeviceSchema, baudrate: BaudrateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
