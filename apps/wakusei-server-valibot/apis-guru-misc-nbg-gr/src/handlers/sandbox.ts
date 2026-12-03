import { os } from '@orpc/server'
import * as v from 'valibot'
import { SandboxRequestSchema, SandboxSchema } from '../components'

export const postSandbox = os
  .route({
    method: 'POST',
    path: '/sandbox',
    tags: ['Sandbox'],
    summary: 'Create Sandbox',
    description: 'Create Sandbox',
    successStatus: 201,
  })
  .input(SandboxRequestSchema)
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSandbox = os
  .route({
    method: 'PUT',
    path: '/sandbox',
    tags: ['Sandbox'],
    summary: 'Import Sandbox',
    description: 'Import Sandbox',
    successStatus: 204,
  })
  .input(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxId = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}',
    tags: ['Sandbox'],
    summary: 'Export Sandbox',
    description: 'Export Sandbox',
  })
  .input(v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSandboxSandboxId = os
  .route({
    method: 'DELETE',
    path: '/sandbox/{sandboxId}',
    tags: ['Sandbox'],
    summary: 'Delete Sandbox',
    description: 'Delete Sandbox',
    successStatus: 204,
  })
  .input(v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
