import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeploySchema, FileSchema, FunctionSchema } from '../components'

export const postDeploysDeployIdCancel = os
  .route({
    method: 'POST',
    path: '/deploys/{deploy_id}/cancel',
    tags: ['deploy'],
    summary: 'Cancel a deploy',
    successStatus: 201,
    successDescription: 'Cancelled',
  })
  .input(v.object({ deploy_id: v.string() }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploysDeployId = os
  .route({ method: 'GET', path: '/deploys/{deploy_id}', tags: ['deploy'], summary: 'Get a deploy' })
  .input(v.object({ deploy_id: v.string() }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeploysDeployId = os
  .route({
    method: 'DELETE',
    path: '/deploys/{deploy_id}',
    tags: ['deploy'],
    summary: 'Delete a deploy',
    description: 'Marks a deploy for deletion.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ deploy_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploysDeployIdLock = os
  .route({
    method: 'POST',
    path: '/deploys/{deploy_id}/lock',
    tags: ['deploy'],
    summary: 'Lock a deploy',
    description:
      "Locks a deploy so that subsequent deploys are built but not published. If the deploy is not the site's published deploy, locking publishes it first. When publishing is gated, the publish and lock are queued and the API responds with 202 Accepted and the deploy; poll `getDeploy` to follow it.",
  })
  .input(v.object({ deploy_id: v.string() }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploysDeployIdUnlock = os
  .route({
    method: 'POST',
    path: '/deploys/{deploy_id}/unlock',
    tags: ['deploy'],
    summary: 'Unlock a deploy',
  })
  .input(v.object({ deploy_id: v.string() }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeploysDeployIdFilesPath = os
  .route({
    method: 'PUT',
    path: '/deploys/{deploy_id}/files/{path}',
    tags: ['file'],
    summary: 'Upload a deploy file',
  })
  .input(
    v.object({
      deploy_id: v.string(),
      path: v.string(),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeploysDeployIdFunctionsName = os
  .route({
    method: 'PUT',
    path: '/deploys/{deploy_id}/functions/{name}',
    tags: ['function'],
    summary: 'Upload a deploy function',
  })
  .input(
    v.object({
      deploy_id: v.string(),
      name: v.string(),
      runtime: v.optional(v.string()),
      invocation_mode: v.optional(v.string()),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(FunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeploysDeployIdServerCodeSha = os
  .route({
    method: 'PUT',
    path: '/deploys/{deploy_id}/server/{code_sha}',
    tags: ['deploy'],
    summary: "Upload a deploy's Netlify Server bundle",
    description:
      "Uploads the deploy's Netlify Server bundle, addressed by the digest the deploy\ndeclared in its `server` property.\n",
  })
  .input(
    v.object({
      deploy_id: v.string(),
      code_sha: v.string(),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeploysDeployIdEdgeFunctionsCodeSha = os
  .route({
    method: 'PUT',
    path: '/deploys/{deploy_id}/edge_functions/{code_sha}',
    tags: ['edgeFunction'],
    summary: "Upload a deploy's edge functions bundle",
  })
  .input(v.object({ deploy_id: v.string(), code_sha: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
