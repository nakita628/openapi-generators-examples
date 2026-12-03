import { os } from '@orpc/server'
import {
  SystemNodesCountResponseSchema,
  SystemStatusSchema,
  SystemSystemInfoResponseSchema,
  SystemVersionResponseSchema,
} from '../components'

export const getSystemInfo = os
  .route({
    method: 'GET',
    path: '/system/info',
    tags: ['system'],
    summary: 'Retrieve system info',
    description: '**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .output(SystemSystemInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemNodes = os
  .route({
    method: 'GET',
    path: '/system/nodes',
    tags: ['system'],
    summary: 'Retrieve the count of nodes',
    description: '**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .output(SystemNodesCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemStatus = os
  .route({
    method: 'GET',
    path: '/system/status',
    tags: ['system'],
    summary: 'Check Portainer status',
    description: 'Retrieve Portainer status\n**Access policy**: public',
    successDescription: 'Success',
  })
  .output(SystemStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemUpgrade = os
  .route({
    method: 'POST',
    path: '/system/upgrade',
    tags: ['system'],
    summary: 'Upgrade Portainer to BE',
    description: 'Upgrade Portainer to BE\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .output(SystemStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemVersion = os
  .route({
    method: 'GET',
    path: '/system/version',
    tags: ['system'],
    summary: 'Check for portainer updates',
    description: 'Check if portainer has an update available\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .output(SystemVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
