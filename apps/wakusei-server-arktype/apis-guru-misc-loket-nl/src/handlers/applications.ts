import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApplicationsApplicationIdAuthorizations = os
  .route({
    method: 'GET',
    path: '/applications/{applicationId}/authorizations',
    tags: ['Application'],
    summary: 'Authorizations for the application',
    description:
      '__Activity name :__ GetApplicationAuthorizationsByApplicationId\n\nGet the authorizations of the application.\nWe expose which activities are accessable by the application and which "rechten" and "producten" are required for the user/employer to enable those activities.\n',
  })
  .input(type({ applicationId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdLogo = os
  .route({
    method: 'GET',
    path: '/applications/{applicationId}/logo',
    tags: ['Application'],
    summary: 'Download the application logo',
    description:
      '__Activity name :__ GetApplicationLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
  })
  .input(type({ applicationId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
