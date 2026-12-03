import { os } from '@orpc/server'
import { PortainerSSLSettingsSchema, SslSslUpdatePayloadSchema } from '../components'

export const getSsl = os
  .route({
    method: 'GET',
    path: '/ssl',
    tags: ['ssl'],
    summary: 'Inspect the ssl settings',
    description: 'Retrieve the ssl settings.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .output(PortainerSSLSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSsl = os
  .route({
    method: 'PUT',
    path: '/ssl',
    tags: ['ssl'],
    summary: 'Update the ssl settings',
    description: 'Update the ssl settings.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(SslSslUpdatePayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
