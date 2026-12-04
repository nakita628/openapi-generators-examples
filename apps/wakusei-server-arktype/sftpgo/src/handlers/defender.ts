import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, DefenderEntrySchema } from '../components'

export const getDefenderHosts = os
  .route({
    method: 'GET',
    path: '/defender/hosts',
    tags: ['defender'],
    summary: 'Get hosts',
    description: 'Returns hosts that are banned or for which some violations have been detected',
    successDescription: 'successful operation',
  })
  .output(type(DefenderEntrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDefenderHostsId = os
  .route({
    method: 'GET',
    path: '/defender/hosts/{id}',
    tags: ['defender'],
    summary: 'Get host by id',
    description: 'Returns the host with the given id, if it exists',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string') }))
  .output(DefenderEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDefenderHostsId = os
  .route({
    method: 'DELETE',
    path: '/defender/hosts/{id}',
    tags: ['defender'],
    summary: 'Removes a host from the defender lists',
    description: 'Unbans the specified host or clears its violations',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
