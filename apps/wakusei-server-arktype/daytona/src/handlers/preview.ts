import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPreviewSandboxIdPublic = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/public',
    tags: ['preview'],
    summary: 'Check if sandbox is public',
    successDescription: 'Public status of the sandbox',
  })
  .input(type({ sandboxId: type('string') }))
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewSandboxIdValidateAuthToken = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/validate/{authToken}',
    tags: ['preview'],
    summary: 'Check if sandbox auth token is valid',
    successDescription: 'Sandbox auth token validation status',
  })
  .input(type({ sandboxId: type('string'), authToken: type('string') }))
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewSandboxIdAccess = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/access',
    tags: ['preview'],
    summary: 'Check if user has access to the sandbox',
    successDescription: 'User access status to the sandbox',
  })
  .input(type({ sandboxId: type('string') }))
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewSignedPreviewTokenPortSandboxId = os
  .route({
    method: 'GET',
    path: '/preview/{signedPreviewToken}/{port}/sandbox-id',
    tags: ['preview'],
    summary: 'Get sandbox ID from signed preview URL token',
    successDescription: 'Sandbox ID from signed preview URL token',
  })
  .input(
    type({
      signedPreviewToken: type('string'),
      port: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
