import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressSchema,
  BaudrateSchema,
  DeviceSchema,
  HatSchema,
  MaxframesSchema,
} from './components'

export const contract = {
  getMbusApi: oc.route({
    method: 'GET',
    path: '/mbus/api',
    description: 'Returns this API specification',
  }),
  getMbusHat: oc
    .route({ method: 'GET', path: '/mbus/hat', description: 'Gets Raspberry Pi Hat information' })
    .output(HatSchema),
  postMbusHatOn: oc.route({
    method: 'POST',
    path: '/mbus/hat/on',
    description: 'Turns on power to the M-Bus',
  }),
  postMbusHatOff: oc.route({
    method: 'POST',
    path: '/mbus/hat/off',
    description: 'Turns off power to the M-Bus',
  }),
  postMbusScanDeviceBaudrate: oc
    .route({
      method: 'POST',
      path: '/mbus/scan/{device}/{baudrate}',
      description: 'Scan the specified device for slaves',
    })
    .input(v.object({ device: DeviceSchema, baudrate: BaudrateSchema })),
  postMbusGetDeviceBaudrateAddress: oc
    .route({
      method: 'POST',
      path: '/mbus/get/{device}/{baudrate}/{address}',
      description: 'Gets data from the slave identified by {address}',
    })
    .input(v.object({ device: DeviceSchema, baudrate: BaudrateSchema, address: AddressSchema })),
  postMbusGetMultiDeviceBaudrateAddressMaxframes: oc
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
    ),
}
