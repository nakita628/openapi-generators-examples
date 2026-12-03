import { os } from '@orpc/server'
import {
  ConfigSchema,
  GarbageCollectionConfigSchema,
  StorageConfigSchema,
  VersionConfigSchema,
} from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['config'],
    description: 'retrieve lakeFS configuration',
    successDescription: 'lakeFS configuration',
  })
  .output(ConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigVersion = os
  .route({
    method: 'GET',
    path: '/config/version',
    tags: ['internal'],
    description: 'get version of lakeFS server',
    deprecated: true,
    successDescription: 'lakeFS version',
  })
  .output(VersionConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigStorage = os
  .route({
    method: 'GET',
    path: '/config/storage',
    tags: ['internal'],
    description: 'retrieve lakeFS storage configuration',
    deprecated: true,
    successDescription: 'lakeFS storage configuration',
  })
  .output(StorageConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigGarbageCollection = os
  .route({
    method: 'GET',
    path: '/config/garbage-collection',
    tags: ['internal'],
    description: 'get information of gc settings',
    successDescription: 'lakeFS garbage collection config',
  })
  .output(GarbageCollectionConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
