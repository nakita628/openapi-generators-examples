import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClaimResponseSchema, JSONDurationSchema } from '../components'

export const getOrgOrgIDOidcCustomClaims = os
  .route({
    method: 'GET',
    path: '/org/{orgID}/oidc-custom-claims',
    tags: ['OIDC Token Management'],
    summary: 'Get org-level claims',
    description: 'Fetches org-level custom claims of OIDC identity tokens',
    successDescription: 'Claims successfully fetched.',
  })
  .input(type({ orgID: type('string.uuid') }))
  .output(ClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIDOidcCustomClaims = os
  .route({
    method: 'DELETE',
    path: '/org/{orgID}/oidc-custom-claims',
    tags: ['OIDC Token Management'],
    summary: 'Delete org-level claims',
    description: 'Deletes org-level custom claims of OIDC identity tokens',
    successDescription: 'Claims successfully deleted.',
  })
  .input(type({ orgID: type('string.uuid'), claims: type('string') }))
  .output(ClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgOrgIDOidcCustomClaims = os
  .route({
    method: 'PATCH',
    path: '/org/{orgID}/oidc-custom-claims',
    tags: ['OIDC Token Management'],
    summary: 'Patch org-level claims',
    description: 'Creates/Updates org-level custom claims of OIDC identity tokens',
    successDescription: 'Claims successfully patched.',
  })
  .input(
    type({ orgID: type('string.uuid'), 'audience?': type('string[]'), 'ttl?': JSONDurationSchema }),
  )
  .output(ClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIDProjectProjectIDOidcCustomClaims = os
  .route({
    method: 'GET',
    path: '/org/{orgID}/project/{projectID}/oidc-custom-claims',
    tags: ['OIDC Token Management'],
    summary: 'Get project-level claims',
    description: 'Fetches project-level custom claims of OIDC identity tokens',
    successDescription: 'Claims successfully fetched.',
  })
  .input(type({ orgID: type('string.uuid'), projectID: type('string.uuid') }))
  .output(ClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIDProjectProjectIDOidcCustomClaims = os
  .route({
    method: 'DELETE',
    path: '/org/{orgID}/project/{projectID}/oidc-custom-claims',
    tags: ['OIDC Token Management'],
    summary: 'Delete project-level claims',
    description: 'Deletes project-level custom claims of OIDC identity tokens',
    successDescription: 'Claims successfully deleted.',
  })
  .input(
    type({ orgID: type('string.uuid'), projectID: type('string.uuid'), claims: type('string') }),
  )
  .output(ClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgOrgIDProjectProjectIDOidcCustomClaims = os
  .route({
    method: 'PATCH',
    path: '/org/{orgID}/project/{projectID}/oidc-custom-claims',
    tags: ['OIDC Token Management'],
    summary: 'Patch project-level claims',
    description: 'Creates/Updates project-level custom claims of OIDC identity tokens',
    successDescription: 'Claims successfully patched.',
  })
  .input(
    type({
      orgID: type('string.uuid'),
      projectID: type('string.uuid'),
      'audience?': type('string[]'),
      'ttl?': JSONDurationSchema,
    }),
  )
  .output(ClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
