import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeviceServerCreateSchema,
  DeviceServerListingSchema,
  DeviceServerReadSchema,
  DeviceServerSchema,
} from '../components'

export const getDeviceServer = os
  .route({
    method: 'GET',
    path: '/device-server',
    tags: ['device-server'],
    description: 'Get a collection of all the DeviceServers you have created.',
    successDescription:
      'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
  })
  .output(type(DeviceServerListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceServer = os
  .route({
    method: 'POST',
    path: '/device-server',
    tags: ['device-server'],
    description:
      'Create a new DeviceServer providing the installation token in the header and signing the request with the private part of the key you used to create the installation. The API Key that you are using will be bound to the IP address of the DeviceServer which you have created.<br/><br/>Using a Wildcard API Key gives you the freedom to make API calls even if the IP address has changed after the POST device-server.<br/><br/>Find out more at this link <a href="https:/bunq.com/en/apikey-dynamic-ip" target="_blank">https:/bunq.com/en/apikey-dynamic-ip</a>.',
    successDescription:
      'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
  })
  .input(DeviceServerSchema)
  .output(DeviceServerCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceServerItemId = os
  .route({
    method: 'GET',
    path: '/device-server/{itemId}',
    tags: ['device-server'],
    description: 'Get one of your DeviceServers.',
    successDescription:
      'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
  })
  .input(
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceServerReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
