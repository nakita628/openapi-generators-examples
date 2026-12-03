import { os } from '@orpc/server'
import { AdminConfigDtoSchema, SystemConfigTemplateStorageOptionDtoSchema } from '../components'

export const getSystemConfig = os
  .route({
    method: 'GET',
    path: '/system-config',
    tags: ['System config', 'Deprecated'],
    summary: 'Get system configuration',
    description: 'Retrieve the current system configuration.',
    deprecated: true,
  })
  .output(AdminConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSystemConfig = os
  .route({
    method: 'PUT',
    path: '/system-config',
    tags: ['System config', 'Deprecated'],
    summary: 'Update system configuration',
    description: 'Update the system configuration with a new system configuration.',
    deprecated: true,
  })
  .input(AdminConfigDtoSchema)
  .output(AdminConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfigDefaults = os
  .route({
    method: 'GET',
    path: '/system-config/defaults',
    tags: ['System config', 'Deprecated'],
    summary: 'Get system configuration defaults',
    description: 'Retrieve the default values for the system configuration.',
    deprecated: true,
  })
  .output(AdminConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfigStorageTemplateOptions = os
  .route({
    method: 'GET',
    path: '/system-config/storage-template-options',
    tags: ['System config', 'Deprecated'],
    summary: 'Get storage template options',
    description: 'Retrieve exemplary storage template options.',
    deprecated: true,
  })
  .output(SystemConfigTemplateStorageOptionDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
