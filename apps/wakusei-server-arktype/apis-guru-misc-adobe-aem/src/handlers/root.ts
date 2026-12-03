import { os } from '@orpc/server'
import { type } from 'arktype'

export const postIntermediatePathAuthorizableIdKsHtml = os
  .route({
    method: 'POST',
    path: '/{intermediatePath}/{authorizableId}.ks.html',
    tags: ['sling'],
    successDescription: 'Retrieved Authorizable Keystore info',
  })
  .input(
    type({
      intermediatePath: type('string'),
      authorizableId: type('string'),
      ':operation?': type('string'),
      'currentPassword?': type('string'),
      'newPassword?': type('string'),
      'rePassword?': type('string'),
      'keyPassword?': type('string'),
      'keyStorePass?': type('string'),
      'alias?': type('string'),
      'newAlias?': type('string'),
      'removeAlias?': type('string'),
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
  .input(type({ intermediatePath: type('string'), authorizableId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntermediatePathAuthorizableIdKeystoreStoreP12 = os
  .route({
    method: 'GET',
    path: '/{intermediatePath}/{authorizableId}/keystore/store.p12',
    tags: ['sling'],
  })
  .input(type({ intermediatePath: type('string'), authorizableId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPath = os
  .route({ method: 'POST', path: '/{path}/', tags: ['sling'], successStatus: 201 })
  .input(type({ path: type('string'), 'jcr:primaryType': type('string'), ':name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPathName = os
  .route({ method: 'GET', path: '/{path}/{name}', tags: ['sling'] })
  .input(type({ path: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPathName = os
  .route({ method: 'POST', path: '/{path}/{name}', tags: ['sling'], successStatus: 201 })
  .input(
    type({
      path: type('string'),
      name: type('string'),
      ':operation?': type('string'),
      'deleteAuthorizable?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePathName = os
  .route({ method: 'DELETE', path: '/{path}/{name}', tags: ['sling'], successStatus: 204 })
  .input(type({ path: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPathNameRwHtml = os
  .route({ method: 'POST', path: '/{path}/{name}.rw.html', tags: ['sling'], successStatus: 201 })
  .input(type({ path: type('string'), name: type('string'), 'addMembers?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
