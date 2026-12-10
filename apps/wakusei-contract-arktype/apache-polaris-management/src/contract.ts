import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CatalogSchema,
  CatalogsSchema,
  CreateCatalogRequestSchema,
  CreatePrincipalRequestSchema,
  CreatePrincipalRoleRequestSchema,
  GrantResourceSchema,
  GrantResourcesSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  PrincipalSchema,
  PrincipalWithCredentialsSchema,
  PrincipalsSchema,
  StorageConfigInfoSchema,
} from './components'

export const contract = {
  getCatalogs: oc
    .route({
      method: 'GET',
      path: '/catalogs',
      description: 'List all catalogs in this polaris service',
      successDescription: 'List of catalogs in the polaris service',
    })
    .output(CatalogsSchema),
  postCatalogs: oc
    .route({
      method: 'POST',
      path: '/catalogs',
      description: 'Add a new Catalog',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateCatalogRequestSchema)
    .output(CatalogSchema),
  getCatalogsCatalogName: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalogName}',
      description: 'Get the details of a catalog',
      successDescription: 'The catalog details',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(CatalogSchema),
  putCatalogsCatalogName: oc
    .route({
      method: 'PUT',
      path: '/catalogs/{catalogName}',
      description: 'Update an existing catalog',
      successDescription: 'The catalog details',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'currentEntityVersion?': type('number.integer').describe(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
        'properties?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
          ),
        'storageConfigInfo?': StorageConfigInfoSchema,
      }),
    )
    .output(CatalogSchema),
  deleteCatalogsCatalogName: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/{catalogName}',
      description: 'Delete an existing catalog. The catalog must be empty.',
      successStatus: 204,
      successDescription: 'Success, no content',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
  getPrincipals: oc
    .route({
      method: 'GET',
      path: '/principals',
      description: 'List the principals for the current catalog',
      successDescription: 'List of principals for this catalog',
    })
    .output(PrincipalsSchema),
  postPrincipals: oc
    .route({
      method: 'POST',
      path: '/principals',
      description: 'Create a principal',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreatePrincipalRequestSchema)
    .output(PrincipalWithCredentialsSchema),
  getPrincipalsPrincipalName: oc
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
    .output(PrincipalSchema),
  putPrincipalsPrincipalName: oc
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
    .output(PrincipalSchema),
  deletePrincipalsPrincipalName: oc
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
    ),
  postPrincipalsPrincipalNameRotate: oc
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
    .output(PrincipalWithCredentialsSchema),
  postPrincipalsPrincipalNameReset: oc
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
    .output(PrincipalWithCredentialsSchema),
  getPrincipalsPrincipalNamePrincipalRoles: oc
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
    .output(PrincipalRolesSchema),
  putPrincipalsPrincipalNamePrincipalRoles: oc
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
    ),
  deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleName: oc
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
    ),
  getPrincipalRoles: oc
    .route({
      method: 'GET',
      path: '/principal-roles',
      description: 'List the principal roles',
      successDescription: 'List of principal roles',
    })
    .output(PrincipalRolesSchema),
  postPrincipalRoles: oc
    .route({
      method: 'POST',
      path: '/principal-roles',
      description: 'Create a principal role',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreatePrincipalRoleRequestSchema)
    .output(PrincipalRoleSchema),
  getPrincipalRolesPrincipalRoleName: oc
    .route({
      method: 'GET',
      path: '/principal-roles/{principalRoleName}',
      description: 'Get the principal role details',
      successDescription: 'The requested principal role',
    })
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(PrincipalRoleSchema),
  putPrincipalRolesPrincipalRoleName: oc
    .route({
      method: 'PUT',
      path: '/principal-roles/{principalRoleName}',
      description: 'Update an existing principalRole',
      successDescription: 'The updated principal role',
    })
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        currentEntityVersion: type('number.integer').describe(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
        properties: type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
          ),
      }),
    )
    .output(PrincipalRoleSchema),
  deletePrincipalRolesPrincipalRoleName: oc
    .route({
      method: 'DELETE',
      path: '/principal-roles/{principalRoleName}',
      description: 'Remove a principal role from polaris',
      successStatus: 204,
      successDescription: 'Success, no content',
    })
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
  getPrincipalRolesPrincipalRoleNamePrincipals: oc
    .route({
      method: 'GET',
      path: '/principal-roles/{principalRoleName}/principals',
      description: 'List the Principals to whom the target principal role has been assigned',
      successDescription: 'List the Principals to whom the target principal role has been assigned',
    })
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(PrincipalsSchema),
  getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: oc
    .route({
      method: 'GET',
      path: '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
      description: 'Get the catalog roles mapped to the principal role',
      successDescription: 'The list of catalog roles mapped to the principal role',
    })
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(CatalogRolesSchema),
  putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: oc
    .route({
      method: 'PUT',
      path: '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
      description: 'Assign a catalog role to a principal role',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRole: CatalogRoleSchema,
      }),
    ),
  deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName: oc
    .route({
      method: 'DELETE',
      path: '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}/{catalogRoleName}',
      description: 'Remove a catalog role from a principal role',
      successStatus: 204,
      successDescription: 'Success, no content',
    })
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
  getCatalogsCatalogNameCatalogRoles: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalogName}/catalog-roles',
      description: 'List existing roles in the catalog',
      successDescription: 'The list of roles that exist in this catalog',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(CatalogRolesSchema),
  postCatalogsCatalogNameCatalogRoles: oc
    .route({
      method: 'POST',
      path: '/catalogs/{catalogName}/catalog-roles',
      description: 'Create a new role in the catalog',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRole: CatalogRoleSchema,
      }),
    )
    .output(CatalogRoleSchema),
  getCatalogsCatalogNameCatalogRolesCatalogRoleName: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
      description: 'Get the details of an existing role',
      successDescription: 'The specified role details',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(CatalogRoleSchema),
  putCatalogsCatalogNameCatalogRolesCatalogRoleName: oc
    .route({
      method: 'PUT',
      path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
      description: 'Update an existing role in the catalog',
      successDescription: 'The specified role details',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        currentEntityVersion: type('number.integer').describe(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
        properties: type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
          ),
      }),
    )
    .output(CatalogRoleSchema),
  deleteCatalogsCatalogNameCatalogRolesCatalogRoleName: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
      description:
        'Delete an existing role from the catalog. All associated grants will also be deleted',
      successStatus: 204,
      successDescription: 'Success, no content',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
  getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/principal-roles',
      description: 'List the PrincipalRoles to which the target catalog role has been assigned',
      successDescription:
        'List the PrincipalRoles to which the target catalog role has been assigned',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(PrincipalRolesSchema),
  getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
      description: 'List the grants the catalog role holds',
      successDescription: 'List of all grants given to the role in this catalog',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(GrantResourcesSchema),
  postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: oc
    .route({
      method: 'POST',
      path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
      description:
        'Delete a specific grant from the role. This may be a subset or a superset of the grants the role has. In case of a subset, the role will retain the grants not specified. If the `cascade` parameter is true, grant revocation will have a cascading effect - that is, if a principal has specific grants on a subresource, and grants are revoked on a parent resource, the grants present on the subresource will be revoked as well. By default, this behavior is disabled and grant revocation only affects the specified resource.',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'cascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        grant: GrantResourceSchema,
      }),
    ),
  putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: oc
    .route({
      method: 'PUT',
      path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
      description: 'Add a new grant to the catalog role',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        grant: GrantResourceSchema,
      }),
    ),
}
