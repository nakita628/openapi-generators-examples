import { os } from '@orpc/server'
import { KeycloakConfigSchema } from '../components'

export const getKeycloakConfig = os
  .route({
    method: 'GET',
    path: '/keycloak/config',
    tags: ['config'],
    summary: 'Get authentification configuration',
    successDescription: 'Get current configuration',
  })
  .output(KeycloakConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
