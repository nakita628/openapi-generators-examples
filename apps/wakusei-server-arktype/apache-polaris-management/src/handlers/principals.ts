import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreatePrincipalRequestSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  PrincipalSchema,
  PrincipalWithCredentialsSchema,
  PrincipalsSchema,
} from '../components'

export const getPrincipals = os
  .route({
    method: 'GET',
    path: '/principals',
    description: 'List the principals for the current catalog',
    successDescription: 'List of principals for this catalog',
  })
  .output(PrincipalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrincipals = os
  .route({
    method: 'POST',
    path: '/principals',
    description: 'Create a principal',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreatePrincipalRequestSchema)
  .output(PrincipalWithCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrincipalsPrincipalName = os
  .route({
    method: 'GET',
    path: '/principals/{principalName}',
    description: 'Get the principal details',
    successDescription: 'The requested principal',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(PrincipalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrincipalsPrincipalName = os
  .route({
    method: 'PUT',
    path: '/principals/{principalName}',
    description: 'Update an existing principal',
    successDescription: 'The updated principal',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      currentEntityVersion: type('number.integer').describe(
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      ),
      properties: type(type({ '[string]': 'string' }))
        .or('null')
        .describe(
          'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
        ),
    }),
  )
  .output(PrincipalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrincipalsPrincipalName = os
  .route({
    method: 'DELETE',
    path: '/principals/{principalName}',
    description: 'Remove a principal from polaris',
    successStatus: 204,
    successDescription: 'Success, no content',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrincipalsPrincipalNameRotate = os
  .route({
    method: 'POST',
    path: '/principals/{principalName}/rotate',
    description:
      "Rotate a principal's credentials and return the new credentials. This operation is *not* idempotent.\nWith the built-in token broker, the previous primary client secret can still be used to request tokens until the next rotation or reset. Unexpired tokens bound to that secret can still be exchanged during that time. If the principal was created with `credentialRotationRequired`, its first rotation invalidates the initial secret immediately.\nToken exchange requires the `polaris-cv` claim. A legacy token without this claim cannot be exchanged even if its issuing secret is still valid.\nIf a client secret may have been exposed, use `resetCredentials` to replace the previous secrets.\nExisting bearer tokens can still authenticate to the Polaris API until they expire, subject to the usual authentication checks. After a role is revoked, a token scoped to all roles uses only the remaining grants. A token that explicitly requests the revoked role fails authentication. Deleting the principal blocks authentication with its existing tokens.",
    successDescription: 'The principal details along with the newly rotated credentials',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(PrincipalWithCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrincipalsPrincipalNameReset = os
  .route({
    method: 'POST',
    path: '/principals/{principalName}/reset',
    description:
      "Replace a principal's credentials and return the new credentials. Polaris generates them by default. If the deployment allows it, the caller can supply credential values. This operation is *not* idempotent.\nWith the built-in token broker, tokens issued with the previous credentials can no longer be exchanged for new tokens. Existing bearer tokens can still authenticate to the Polaris API until they expire, subject to the usual authentication checks. After a role is revoked, a token scoped to all roles uses only the remaining grants. A token that explicitly requests the revoked role fails authentication. Deleting the principal blocks authentication with its existing tokens.",
    successDescription: 'The principal details along with the newly reset credentials',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'clientId?': type('string').describe(
        'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
      ),
      'clientSecret?': type('string').describe(
        'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
      ),
    }),
  )
  .output(PrincipalWithCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrincipalsPrincipalNamePrincipalRoles = os
  .route({
    method: 'GET',
    path: '/principals/{principalName}/principal-roles',
    description: 'List the roles assigned to the principal',
    successDescription: 'List of roles assigned to this principal',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(PrincipalRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrincipalsPrincipalNamePrincipalRoles = os
  .route({
    method: 'PUT',
    path: '/principals/{principalName}/principal-roles',
    description: 'Add a role to the principal',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      principalRole: PrincipalRoleSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleName = os
  .route({
    method: 'DELETE',
    path: '/principals/{principalName}/principal-roles/{principalRoleName}',
    description: 'Remove a role from a catalog principal',
    successStatus: 204,
    successDescription: 'Success, no content',
  })
  .input(
    type({
      principalName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      principalRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
