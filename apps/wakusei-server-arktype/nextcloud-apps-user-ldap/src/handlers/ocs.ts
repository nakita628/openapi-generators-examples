import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ configID: 'string' }) }) }))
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
    type({
      configID: type('string').and(/^.*$/),
      'showPassword?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) }))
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
    type({
      configID: type('string').and(/^.*$/),
      configData: type({ '[string]': type({}) }).describe('New config'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) }))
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
  .input(type({ configID: type('string').and(/^.*$/) }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ configID: type('string').and(/^.*$/) }))
  .output(
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ success: 'boolean', message: 'string' }) }),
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
  .input(type({ configID: type('string').and(/^.*$/) }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ configID: 'string' }) }) }))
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
    type({
      configID: type('string'),
      wizardAction: type('string'),
      'loginName?': type('string | null').describe('Login name to test for testLoginName action'),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          changes: type({
            '[string]': type(
              type(
                type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('string'),
              ).or(
                type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
            ).or('string[]'),
          }),
          'options?': type({ '[string]': 'string[]' }),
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
    type({ subject: type("'user' | 'group'").describe('Whether to clear group or user mappings') }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
