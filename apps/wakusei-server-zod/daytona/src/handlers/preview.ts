import { os } from '@orpc/server'
import * as z from 'zod'

export const getPreviewSandboxIdPublic = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/public',
    tags: ['preview'],
    summary: 'Check if sandbox is public',
    successDescription: 'Public status of the sandbox',
  })
  .input(z.object({ sandboxId: z.string() }))
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewSandboxIdValidateAuthToken = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/validate/{authToken}',
    tags: ['preview'],
    summary: 'Check if sandbox auth token is valid',
    successDescription: 'Sandbox auth token validation status',
  })
  .input(z.object({ sandboxId: z.string(), authToken: z.string() }))
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewSandboxIdAccess = os
  .route({
    method: 'GET',
    path: '/preview/{sandboxId}/access',
    tags: ['preview'],
    summary: 'Check if user has access to the sandbox',
    successDescription: 'User access status to the sandbox',
  })
  .input(z.object({ sandboxId: z.string() }))
  .output(z.boolean())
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
    z.object({
      signedPreviewToken: z.string(),
      port: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
