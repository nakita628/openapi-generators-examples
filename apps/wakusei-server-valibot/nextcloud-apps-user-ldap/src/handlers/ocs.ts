import { os } from '@orpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const postOcsV2PhpAppsUserLdapApiV1Config = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/config',
    tags: ['configapi'],
    summary: 'Create a new (empty) configuration and return the resulting prefix',
    description: 'This endpoint requires admin access',
    successDescription: 'Config created successfully',
  })
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ configID: v.string() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserLdapApiV1ConfigConfigID = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}',
    tags: ['configapi'],
    summary: 'Get a configuration',
    description:
      'Output can look like this: <?xml version="1.0"?> <ocs> <meta> <status>ok</status> <statuscode>200</statuscode> <message>OK</message> </meta> <data> <ldapHost>ldaps://my.ldap.server</ldapHost> <ldapPort>7770</ldapPort> <ldapBackupHost></ldapBackupHost> <ldapBackupPort></ldapBackupPort> <ldapBase>ou=small,dc=my,dc=ldap,dc=server</ldapBase> <ldapBaseUsers>ou=users,ou=small,dc=my,dc=ldap,dc=server</ldapBaseUsers> <ldapBaseGroups>ou=small,dc=my,dc=ldap,dc=server</ldapBaseGroups> <ldapAgentName>cn=root,dc=my,dc=ldap,dc=server</ldapAgentName> <ldapAgentPassword>clearTextWithShowPassword=1</ldapAgentPassword> <ldapTLS>1</ldapTLS> <turnOffCertCheck>0</turnOffCertCheck> <ldapIgnoreNamingRules/> <ldapUserActiveState>active</ldapUserActiveState> <ldapUserDisplayName>displayname</ldapUserDisplayName> <ldapUserDisplayName2>uid</ldapUserDisplayName2> <ldapUserFilterObjectclass>inetOrgPerson</ldapUserFilterObjectclass> <ldapUserFilterGroups></ldapUserFilterGroups> <ldapUserFilter>(&amp;(objectclass=nextcloudUser)(nextcloudEnabled=TRUE))</ldapUserFilter> <ldapUserFilterMode>1</ldapUserFilterMode> <ldapGroupFilter>(&amp;(|(objectclass=nextcloudGroup)))</ldapGroupFilter> <ldapGroupFilterMode>0</ldapGroupFilterMode> <ldapGroupFilterObjectclass>nextcloudGroup</ldapGroupFilterObjectclass> <ldapGroupFilterGroups></ldapGroupFilterGroups> <ldapGroupDisplayName>cn</ldapGroupDisplayName> <ldapGroupMemberAssocAttr>memberUid</ldapGroupMemberAssocAttr> <ldapLoginFilter>(&amp;(|(objectclass=inetOrgPerson))(uid=%uid))</ldapLoginFilter> <ldapLoginFilterMode>0</ldapLoginFilterMode> <ldapLoginFilterEmail>0</ldapLoginFilterEmail> <ldapLoginFilterUsername>1</ldapLoginFilterUsername> <ldapLoginFilterAttributes></ldapLoginFilterAttributes> <ldapQuotaAttribute></ldapQuotaAttribute> <ldapQuotaDefault></ldapQuotaDefault> <ldapEmailAttribute>mail</ldapEmailAttribute> <ldapCacheTTL>20</ldapCacheTTL> <ldapUuidUserAttribute>auto</ldapUuidUserAttribute> <ldapUuidGroupAttribute>auto</ldapUuidGroupAttribute> <ldapOverrideMainServer></ldapOverrideMainServer> <ldapConfigurationActive>1</ldapConfigurationActive> <ldapAttributesForUserSearch>uid;sn;givenname</ldapAttributesForUserSearch> <ldapAttributesForGroupSearch></ldapAttributesForGroupSearch> <ldapExperiencedAdmin>0</ldapExperiencedAdmin> <homeFolderNamingRule></homeFolderNamingRule> <hasMemberOfFilterSupport></hasMemberOfFilterSupport> <useMemberOfToDetectMembership>1</useMemberOfToDetectMembership> <ldapExpertUsernameAttr>uid</ldapExpertUsernameAttr> <ldapExpertUUIDUserAttr>uid</ldapExpertUUIDUserAttr> <ldapExpertUUIDGroupAttr></ldapExpertUUIDGroupAttr> <lastJpegPhotoLookup>0</lastJpegPhotoLookup> <ldapNestedGroups>0</ldapNestedGroups> <ldapPagingSize>500</ldapPagingSize> <turnOnPasswordChange>1</turnOnPasswordChange> <ldapDynamicGroupMemberURL></ldapDynamicGroupMemberURL> </data> </ocs>\nThis endpoint requires admin access',
    successDescription: 'Config returned',
  })
  .input(
    v.object({
      configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), ''),
      showPassword: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsUserLdapApiV1ConfigConfigID = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}',
    tags: ['configapi'],
    summary: 'Modify a configuration',
    description: 'This endpoint requires admin access',
    successDescription: 'Config returned',
  })
  .input(
    v.object({
      configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), ''),
      configData: v.pipe(v.record(v.string(), v.object({})), v.description('New config')),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigID = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}',
    tags: ['configapi'],
    summary: 'Delete a LDAP configuration',
    description: 'This endpoint requires admin access',
    successDescription: 'Config deleted successfully',
  })
  .input(v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTest = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}/test',
    tags: ['configapi'],
    summary: 'Test a configuration',
    description: 'This endpoint requires admin access',
    successDescription: 'Test was run and results are returned',
  })
  .input(v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ success: v.boolean(), message: v.string() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopy = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}/copy',
    tags: ['configapi'],
    summary: 'Copy a configuration',
    description: 'This endpoint requires admin access',
    successDescription: 'Config was copied, new configID was returned',
  })
  .input(v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') }))
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ configID: v.string() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardAction = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/wizard/{configID}/{wizardAction}',
    tags: ['wizard'],
    summary: 'Run a wizard action and returns the result',
    description: 'This endpoint requires admin access',
    successDescription: 'Wizard action result',
  })
  .input(
    v.object({
      configID: v.string(),
      wizardAction: v.string(),
      loginName: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Login name to test for testLoginName action'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          changes: v.record(
            v.string(),
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.string(),
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
              v.array(v.string()),
            ]),
          ),
          options: v.optional(v.record(v.string(), v.array(v.string()))),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsUserLdapApiV1WizardClearMappings = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/user_ldap/api/v1/wizard/clearMappings',
    tags: ['wizard'],
    summary: 'Clear user or group mappings',
    description: 'This endpoint requires admin access',
    successDescription: 'Clearing was done successfuly',
  })
  .input(
    v.object({
      subject: v.pipe(
        v.picklist(['user', 'group']),
        v.description('Whether to clear group or user mappings'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
