import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      orgID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      orgID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      claims: v.string(),
    }),
  )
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
    v.object({
      orgID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      audience: v.optional(v.array(v.string())),
      ttl: v.optional(JSONDurationSchema),
    }),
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
  .input(
    v.object({
      orgID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      orgID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      claims: v.string(),
    }),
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
    v.object({
      orgID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      audience: v.optional(v.array(v.string())),
      ttl: v.optional(JSONDurationSchema),
    }),
  )
  .output(ClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
