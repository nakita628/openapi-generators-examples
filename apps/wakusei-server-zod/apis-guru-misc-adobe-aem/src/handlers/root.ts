import { os } from '@orpc/server'
import * as z from 'zod'

export const postIntermediatePathAuthorizableIdKsHtml = os
  .route({
    method: 'POST',
    path: '/{intermediatePath}/{authorizableId}.ks.html',
    tags: ['sling'],
    successDescription: 'Retrieved Authorizable Keystore info',
  })
  .input(
    z.object({
      intermediatePath: z.string(),
      authorizableId: z.string(),
      ':operation': z.string().exactOptional(),
      currentPassword: z.string().exactOptional(),
      newPassword: z.string().exactOptional(),
      rePassword: z.string().exactOptional(),
      keyPassword: z.string().exactOptional(),
      keyStorePass: z.string().exactOptional(),
      alias: z.string().exactOptional(),
      newAlias: z.string().exactOptional(),
      removeAlias: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntermediatePathAuthorizableIdKsJson = os
  .route({
    method: 'GET',
    path: '/{intermediatePath}/{authorizableId}.ks.json',
    tags: ['sling'],
    successDescription: 'Retrieved Authorizable Keystore info',
  })
  .input(z.object({ intermediatePath: z.string(), authorizableId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntermediatePathAuthorizableIdKeystoreStoreP12 = os
  .route({
    method: 'GET',
    path: '/{intermediatePath}/{authorizableId}/keystore/store.p12',
    tags: ['sling'],
  })
  .input(z.object({ intermediatePath: z.string(), authorizableId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPath = os
  .route({ method: 'POST', path: '/{path}/', tags: ['sling'], successStatus: 201 })
  .input(z.object({ path: z.string(), 'jcr:primaryType': z.string(), ':name': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPathName = os
  .route({ method: 'GET', path: '/{path}/{name}', tags: ['sling'] })
  .input(z.object({ path: z.string(), name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPathName = os
  .route({ method: 'POST', path: '/{path}/{name}', tags: ['sling'], successStatus: 201 })
  .input(
    z.object({
      path: z.string(),
      name: z.string(),
      ':operation': z.string().exactOptional(),
      deleteAuthorizable: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePathName = os
  .route({ method: 'DELETE', path: '/{path}/{name}', tags: ['sling'], successStatus: 204 })
  .input(z.object({ path: z.string(), name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPathNameRwHtml = os
  .route({ method: 'POST', path: '/{path}/{name}.rw.html', tags: ['sling'], successStatus: 201 })
  .input(z.object({ path: z.string(), name: z.string(), addMembers: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
