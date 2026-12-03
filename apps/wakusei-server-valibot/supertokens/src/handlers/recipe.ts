import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantInputSchema,
  TenantInputV2Schema,
  UserIdSchema,
} from '../components'

export const postRecipeTotpDeviceImport = os
  .route({
    method: 'POST',
    path: '/recipe/totp/device/import',
    tags: ['Totp Recipe'],
    description: 'Add a TOTP device for a user and enable TOTP if not already enabled.\n',
    successDescription: 'Indicates success with the status and secret properties',
  })
  .input(
    v.object({
      userId: UserIdSchema,
      deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
      skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
      period: v.pipe(v.number(), v.metadata({ examples: [30] })),
      secretKey: v.pipe(v.string(), v.metadata({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] })),
    }),
  )
  .output(
    v.union([
      v.partial(
        v.object({
          status: StatusOKSchema,
          deviceName: v.pipe(v.string(), v.metadata({ examples: ['d1'] })),
        }),
      ),
      v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeMultitenancyConnectionuridomain = os
  .route({
    method: 'PUT',
    path: '/recipe/multitenancy/connectionuridomain',
    tags: ['Multitenancy Recipe'],
    description:
      'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreate or update a connection uri domain.\n\nSuperTokens subscription license key is required, if not using the base connection uri domain.\n\nThis request must originate from public app and public tenant on the base\nconnection uri domain.\n\nIf creating a new connection uri domain, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing connection uri domain,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: The core config must contain a unique connection to the storage layer, because sharing of database between 2 different connection uri domains is not allowed.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain. In order to update config for the default connectionUriDomain, you must edit the config.yaml or the docker env directly.\n',
    deprecated: true,
    successDescription: 'Create or Update connection uri domain result',
  })
  .input(
    v.intersect([
      v.object({
        connectionUriDomain: v.pipe(
          v.string(),
          v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
        ),
      }),
      TenantInputSchema,
    ]),
  )
  .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeMultitenancyConnectionuridomainV2 = os
  .route({
    method: 'PUT',
    path: '/recipe/multitenancy/connectionuridomain/v2',
    tags: ['Multitenancy Recipe'],
    description:
      "Create or update a connection uri domain.\n\nSuperTokens subscription license key is required, if not using the base connection uri domain.\n\nThis request must originate from public app and public tenant on the base\nconnection uri domain.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the connection URI domain (public app, public tenant).\n- `[]` (empty array): No login methods will be enabled for the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the connection URI domain (public app, public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new connection uri domain, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the connection URI domain (public app, public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing connection uri domain,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: The core config must contain a unique connection to the storage layer, because sharing of database between 2 different connection uri domains is not allowed.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain. In order to update config for the default connectionUriDomain, you must edit the config.yaml or the docker env directly.\n",
    successDescription: 'Create or Update connection uri domain result',
  })
  .input(
    v.intersect([
      v.object({
        connectionUriDomain: v.pipe(
          v.string(),
          v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
        ),
      }),
      TenantInputV2Schema,
    ]),
  )
  .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeMultitenancyConnectionuridomainRemove = os
  .route({
    method: 'POST',
    path: '/recipe/multitenancy/connectionuridomain/remove',
    tags: ['Multitenancy Recipe'],
    description:
      'Delete a connection uri domain.\n\nDeletion of base connection uri domain is not allowed.\n\nThe request must originate from base connection uri domain and public app and tenant.\n\nNote: There should be no apps or tenants (other than the public app and public tenant) belonging to the connection uri domain to be able to delete it.\n',
    successDescription: 'Remove connection uri domain result',
  })
  .input(
    v.object({
      connectionUriDomain: v.pipe(
        v.string(),
        v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
      ),
    }),
  )
  .output(v.object({ status: StatusOKSchema, didExist: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeMultitenancyConnectionuridomainList = os
  .route({
    method: 'GET',
    path: '/recipe/multitenancy/connectionuridomain/list',
    tags: ['Multitenancy Recipe'],
    description:
      "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all connection uri domains.\n\nRequest must originate from base connection uri domain and public app and tenant.\n",
    deprecated: true,
    successDescription: 'List of connection uri domains',
  })
  .output(
    v.object({
      status: StatusOKSchema,
      connectionUriDomains: v.array(
        v.partial(
          v.object({
            connectionUriDomain: v.pipe(
              v.string(),
              v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
            ),
            apps: v.array(
              v.partial(
                v.object({
                  appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                  tenants: v.array(TenantConfigSchema),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeMultitenancyConnectionuridomainListV2 = os
  .route({
    method: 'GET',
    path: '/recipe/multitenancy/connectionuridomain/list/v2',
    tags: ['Multitenancy Recipe'],
    description:
      'Get a list of all connection uri domains.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from base connection uri domain and public app and tenant.\n',
    successDescription: 'List of connection uri domains',
  })
  .output(
    v.object({
      status: StatusOKSchema,
      connectionUriDomains: v.array(
        v.partial(
          v.object({
            connectionUriDomain: v.pipe(
              v.string(),
              v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
            ),
            apps: v.array(
              v.partial(
                v.object({
                  appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                  tenants: v.array(TenantConfigV2Schema),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeMultitenancyApp = os
  .route({
    method: 'PUT',
    path: '/recipe/multitenancy/app',
    tags: ['Multitenancy Recipe'],
    description:
      'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreate or update an app.\n\nSuperTokens subscription license key is required.\n\nIf creating a new app, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing app,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: the newly created app will use the same connection uri domain from which\nthis request originates and the request must originate from public app and public tenant.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app. In order to update config for the default connectionUriDomain and public app, you must edit the config.yaml or the docker env directly.\n',
    deprecated: true,
    successDescription: 'Create or Update app result',
  })
  .input(
    v.intersect([
      v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
      TenantInputSchema,
    ]),
  )
  .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeMultitenancyAppV2 = os
  .route({
    method: 'PUT',
    path: '/recipe/multitenancy/app/v2',
    tags: ['Multitenancy Recipe'],
    description:
      "Create or update an app.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the app (public tenant).\n- `[]` (empty array): No login methods will be enabled for the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the app (public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new app, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the app (public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing app,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: the newly created app will use the same connection uri domain from which\nthis request originates and the request must originate from public app and public tenant.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app. In order to update config for the default connectionUriDomain and public app, you must edit the config.yaml or the docker env directly.\n",
    successDescription: 'Create or Update app result',
  })
  .input(
    v.intersect([
      v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
      TenantInputV2Schema,
    ]),
  )
  .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeMultitenancyAppRemove = os
  .route({
    method: 'POST',
    path: '/recipe/multitenancy/app/remove',
    tags: ['Multitenancy Recipe'],
    description:
      'Delete an app.\n\nRequest must originate from public app and tenant.\n\nNote: No tenants (other than the public tenant) must belong to the app to be able to delete it.\n',
    successDescription: 'Remove app result',
  })
  .input(v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }))
  .output(v.object({ status: StatusOKSchema, didExist: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeMultitenancyAppList = os
  .route({
    method: 'GET',
    path: '/recipe/multitenancy/app/list',
    tags: ['Multitenancy Recipe'],
    description:
      "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all apps in a connection uri domain.\n\nRequest must originate from public app and tenant.\n",
    deprecated: true,
    successDescription: 'List of apps',
  })
  .output(
    v.object({
      status: StatusOKSchema,
      apps: v.array(
        v.partial(
          v.object({
            appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
            tenants: v.array(TenantConfigSchema),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeMultitenancyAppListV2 = os
  .route({
    method: 'GET',
    path: '/recipe/multitenancy/app/list/v2',
    tags: ['Multitenancy Recipe'],
    description:
      'Get a list of all apps in a connection uri domain.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public app and tenant.\n',
    successDescription: 'List of apps',
  })
  .output(
    v.object({
      status: StatusOKSchema,
      apps: v.array(
        v.partial(
          v.object({
            appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
            tenants: v.array(TenantConfigV2Schema),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
