import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateSecurityProfileResponseSchema,
  DescribeSecurityProfileResponseSchema,
  SecurityProfilePermissionSchema,
  SecurityProfilePolicyValueSchema,
  TagRestrictedResourceNameSchema,
  TagValueSchema,
} from '../components'

export const putSecurityProfilesInstanceId = os
  .route({
    method: 'PUT',
    path: '/security-profiles/{InstanceId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a security profile.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      SecurityProfileName: type('string')
        .and(/^[ a-zA-Z0-9_@-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the security profile.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the security profile.'),
      'Permissions?': type(type(SecurityProfilePermissionSchema).array())
        .and(type('unknown[] <= 500'))
        .describe(
          'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
      'AllowedAccessControlTags?': type({ '[string]': SecurityProfilePolicyValueSchema }).describe(
        'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
      ),
      'TagRestrictedResources?': type(type(TagRestrictedResourceNameSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
        ),
    }),
  )
  .output(CreateSecurityProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityProfilesInstanceIdSecurityProfileId = os
  .route({
    method: 'GET',
    path: '/security-profiles/{InstanceId}/{SecurityProfileId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Gets basic information about the security profle.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      SecurityProfileId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DescribeSecurityProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityProfilesInstanceIdSecurityProfileId = os
  .route({
    method: 'POST',
    path: '/security-profiles/{InstanceId}/{SecurityProfileId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates a security profile.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      SecurityProfileId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the security profile.'),
      'Permissions?': type(type(SecurityProfilePermissionSchema).array())
        .and(type('unknown[] <= 500'))
        .describe(
          'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
        ),
      'AllowedAccessControlTags?': type({ '[string]': SecurityProfilePolicyValueSchema }).describe(
        'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
      ),
      'TagRestrictedResources?': type(type(TagRestrictedResourceNameSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityProfilesInstanceIdSecurityProfileId = os
  .route({
    method: 'DELETE',
    path: '/security-profiles/{InstanceId}/{SecurityProfileId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes a security profile.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      SecurityProfileId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
