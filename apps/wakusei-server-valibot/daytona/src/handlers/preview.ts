import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPreviewSandboxIdPublic = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/public',
    tags: ['preview'],
    summary: 'Check if sandbox is public',
    successDescription: 'Public status of the sandbox',
  })
  .input(v.object({ sandboxId: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewSandboxIdValidateAuthToken = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/validate/{authToken}',
    tags: ['preview'],
    summary: 'Check if sandbox auth token is valid',
    successDescription: 'Sandbox auth token validation status',
  })
  .input(v.object({ sandboxId: v.string(), authToken: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewSandboxIdAccess = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/access',
    tags: ['preview'],
    summary: 'Check if user has access to the sandbox',
    successDescription: 'User access status to the sandbox',
  })
  .input(v.object({ sandboxId: v.string() }))
  .output(v.boolean())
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
    v.object({
      signedPreviewToken: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
