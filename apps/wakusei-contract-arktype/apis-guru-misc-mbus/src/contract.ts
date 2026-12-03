import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
  postMbusGetDeviceBaudrateAddress: oc
    .route({
      method: 'POST',
      path: '/mbus/get/{device}/{baudrate}/{address}',
      description: 'Gets data from the slave identified by {address}',
    })
    .input(type({ device: DeviceSchema, baudrate: BaudrateSchema, address: AddressSchema })),
  postMbusGetMultiDeviceBaudrateAddressMaxframes: oc
    .route({
      method: 'POST',
      path: '/mbus/getMulti/{device}/{baudrate}/{address}/{maxframes}',
      description:
        'Gets data from the slave identified by {address}, and supports multiple responses from the slave',
    })
    .input(
      type({
        device: DeviceSchema,
        baudrate: BaudrateSchema,
        address: AddressSchema,
        maxframes: MaxframesSchema,
      }),
    ),
  getMbusHat: oc
    .route({ method: 'GET', path: '/mbus/hat', description: 'Gets Raspberry Pi Hat information' })
    .output(HatSchema),
  postMbusHatOff: oc.route({
    method: 'POST',
    path: '/mbus/hat/off',
    description: 'Turns off power to the M-Bus',
  }),
  postMbusHatOn: oc.route({
    method: 'POST',
    path: '/mbus/hat/on',
    description: 'Turns on power to the M-Bus',
  }),
  postMbusScanDeviceBaudrate: oc
    .route({
      method: 'POST',
      path: '/mbus/scan/{device}/{baudrate}',
      description: 'Scan the specified device for slaves',
    })
    .input(type({ device: DeviceSchema, baudrate: BaudrateSchema })),
}
