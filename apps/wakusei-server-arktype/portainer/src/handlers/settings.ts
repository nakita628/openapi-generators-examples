import { os } from '@orpc/server'
import {
  PortainerSettingsSchema,
  SettingsPublicSettingsResponseSchema,
  SettingsSettingsUpdatePayloadSchema,
} from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/settings',
    tags: ['settings'],
    summary: 'Retrieve Portainer settings',
    description: 'Retrieve Portainer settings.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .output(PortainerSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettings = os
  .route({
    method: 'PUT',
    path: '/settings',
    tags: ['settings'],
    summary: 'Update Portainer settings',
    description: 'Update Portainer settings.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(SettingsSettingsUpdatePayloadSchema)
  .output(PortainerSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPublic = os
  .route({
    method: 'GET',
    path: '/settings/public',
    tags: ['settings'],
    summary: 'Retrieve Portainer public settings',
    description:
      'Retrieve public settings. Returns a small set of settings that are not reserved to administrators only.\n**Access policy**: public',
    successDescription: 'Success',
  })
  .output(SettingsPublicSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
