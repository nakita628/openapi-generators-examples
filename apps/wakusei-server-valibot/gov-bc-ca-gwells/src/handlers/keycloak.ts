import { os } from '@orpc/server'

export const getKeycloak = os
  .route({
    method: 'GET',
    path: '/keycloak',
    tags: ['keycloak'],
    description: 'serves keycloak config',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
