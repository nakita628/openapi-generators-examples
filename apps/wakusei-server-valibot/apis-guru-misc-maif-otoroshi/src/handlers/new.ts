import { os } from '@orpc/server'
import { ApiKeySchema, GroupSchema, ServiceSchema } from '../components'

export const getNewApikey = os
  .route({
    method: 'GET',
    path: '/new/apikey',
    tags: ['templates'],
    summary: 'Get a template of an Otoroshi Api Key',
    description: 'Get a template of an Otoroshi Api Key. The generated entity is not persisted',
    successDescription: 'Successful operation',
  })
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNewGroup = os
  .route({
    method: 'GET',
    path: '/new/group',
    tags: ['templates'],
    summary: 'Get a template of an Otoroshi service group',
    description:
      'Get a template of an Otoroshi service group. The generated entity is not persisted',
    successDescription: 'Successful operation',
  })
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNewService = os
  .route({
    method: 'GET',
    path: '/new/service',
    tags: ['templates'],
    summary: 'Get a template of an Otoroshi service descriptor',
    description:
      'Get a template of an Otoroshi service descriptor. The generated entity is not persisted',
    successDescription: 'Successful operation',
  })
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
