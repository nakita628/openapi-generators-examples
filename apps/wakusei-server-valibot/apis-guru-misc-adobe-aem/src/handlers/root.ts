import { os } from '@orpc/server'
import * as v from 'valibot'

export const postIntermediatePathAuthorizableIdKsHtml = os
  .route({
    method: 'POST',
    path: '/{intermediatePath}/{authorizableId}.ks.html',
    tags: ['sling'],
    successDescription: 'Retrieved Authorizable Keystore info',
  })
  .input(
    v.object({
      intermediatePath: v.string(),
      authorizableId: v.string(),
      ':operation': v.optional(v.string()),
      currentPassword: v.optional(v.string()),
      newPassword: v.optional(v.string()),
      rePassword: v.optional(v.string()),
      keyPassword: v.optional(v.string()),
      keyStorePass: v.optional(v.string()),
      alias: v.optional(v.string()),
      newAlias: v.optional(v.string()),
      removeAlias: v.optional(v.string()),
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
  .input(v.object({ intermediatePath: v.string(), authorizableId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntermediatePathAuthorizableIdKeystoreStoreP12 = os
  .route({
    method: 'GET',
    path: '/{intermediatePath}/{authorizableId}/keystore/store.p12',
    tags: ['sling'],
  })
  .input(v.object({ intermediatePath: v.string(), authorizableId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPath = os
  .route({ method: 'POST', path: '/{path}/', tags: ['sling'], successStatus: 201 })
  .input(v.object({ path: v.string(), 'jcr:primaryType': v.string(), ':name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPathName = os
  .route({ method: 'GET', path: '/{path}/{name}', tags: ['sling'] })
  .input(v.object({ path: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPathName = os
  .route({ method: 'POST', path: '/{path}/{name}', tags: ['sling'], successStatus: 201 })
  .input(
    v.object({
      path: v.string(),
      name: v.string(),
      ':operation': v.optional(v.string()),
      deleteAuthorizable: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePathName = os
  .route({ method: 'DELETE', path: '/{path}/{name}', tags: ['sling'], successStatus: 204 })
  .input(v.object({ path: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPathNameRwHtml = os
  .route({ method: 'POST', path: '/{path}/{name}.rw.html', tags: ['sling'], successStatus: 201 })
  .input(v.object({ path: v.string(), name: v.string(), addMembers: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
