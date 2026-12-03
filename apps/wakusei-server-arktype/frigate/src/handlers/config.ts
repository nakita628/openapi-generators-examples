import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppConfigSetBodySchema } from '../components'

export const getConfigSchemaJson = os
  .route({
    method: 'GET',
    path: '/config/schema.json',
    tags: ['App'],
    summary: 'Config Schema',
    description: '**Access:** Public — no authentication required.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['App'],
    summary: 'Config',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigRawPaths = os
  .route({
    method: 'GET',
    path: '/config/raw_paths',
    tags: ['App'],
    summary: 'Config Raw Paths',
    description:
      '**Access:** Admin role required.\n\nAdmin-only endpoint that returns camera paths and go2rtc streams without credential masking.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigRaw = os
  .route({
    method: 'GET',
    path: '/config/raw',
    tags: ['App'],
    summary: 'Config Raw',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigSave = os
  .route({
    method: 'POST',
    path: '/config/save',
    tags: ['App'],
    summary: 'Config Save',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .input(type({ save_option: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConfigSet = os
  .route({
    method: 'PUT',
    path: '/config/set',
    tags: ['App'],
    summary: 'Config Set',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .input(AppConfigSetBodySchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
