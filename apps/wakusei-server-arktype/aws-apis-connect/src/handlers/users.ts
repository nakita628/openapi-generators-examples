import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AfterContactWorkTimeLimitSchema,
  AgentFirstNameSchema,
  AgentLastNameSchema,
  AutoAcceptSchema,
  CreateUserResponseSchema,
  DescribeUserResponseSchema,
  DismissUserContactResponseSchema,
  EmailSchema,
  PhoneNumberSchema,
  PhoneTypeSchema,
  PutUserStatusResponseSchema,
  SecurityProfileIdSchema,
  TagValueSchema,
} from '../components'

export const putUsersInstanceId = os
  .route({
    method: 'PUT',
    path: '/users/{InstanceId}',
    description:
      '<p>Creates a user account for the specified Amazon Connect instance.</p> <p>For information about how to create user accounts using the Amazon Connect console, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/user-management.html">Add Users</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
        ),
      'Password?': type('string')
        .and(/\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//)
        .describe(
          'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
        ),
      'IdentityInfo?': type({
        'FirstName?': type(AgentFirstNameSchema).and(
          type('unknown').describe(
            'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
          ),
        ),
        'LastName?': type(AgentLastNameSchema).and(
          type('unknown').describe(
            'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
          ),
        ),
        'Email?': type(EmailSchema).and(
          type('unknown').describe(
            'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
          ),
        ),
        'SecondaryEmail?': type(EmailSchema).and(
          type('unknown').describe(
            "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
          ),
        ),
        'Mobile?': type(PhoneNumberSchema).and(
          type('unknown').describe("The user's mobile number."),
        ),
      }).describe('Contains information about the identity of a user.'),
      PhoneConfig: type({
        'PhoneType?': type(PhoneTypeSchema).and(type('unknown').describe('The phone type.')),
        'AutoAccept?': type(AutoAcceptSchema).and(
          type('unknown').describe('The Auto accept setting.'),
        ),
        'AfterContactWorkTimeLimit?': type(AfterContactWorkTimeLimitSchema).and(
          type('unknown').describe(
            '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
          ),
        ),
        'DeskPhoneNumber?': type(PhoneNumberSchema).and(
          type('unknown').describe("The phone number for the user's desk phone."),
        ),
      }).describe('Contains information about the phone configuration settings for a user.'),
      'DirectoryUserId?': type('string').describe(
        '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
      ),
      SecurityProfileIds: type(type(SecurityProfileIdSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The identifier of the security profile for the user.'),
      RoutingProfileId: type('string').describe(
        'The identifier of the routing profile for the user.',
      ),
      'HierarchyGroupId?': type('string').describe(
        'The identifier of the hierarchy group for the user.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    }),
  )
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersInstanceIdUserId = os
  .route({
    method: 'GET',
    path: '/users/{InstanceId}/{UserId}',
    description:
      'Describes the specified user account. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID in the Amazon Connect console</a> (it’s the final part of the ARN). The console does not display the user IDs. Instead, list the users and note the IDs provided in the output.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DescribeUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersInstanceIdUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{InstanceId}/{UserId}',
    description:
      '<p>Deletes a user account from the specified Amazon Connect instance.</p> <p>For information about what happens to a user\'s data when their account is deleted, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/delete-users.html">Delete Users from Your Amazon Connect Instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      UserId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInstanceIdUserIdContact = os
  .route({
    method: 'POST',
    path: '/users/{InstanceId}/{UserId}/contact',
    description:
      'Dismisses contacts from an agent’s CCP and returns the agent to an available state, which allows the agent to receive a new routed contact. Contacts can only be dismissed if they are in a <code>MISSED</code>, <code>ERROR</code>, <code>ENDED</code>, or <code>REJECTED</code> state in the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">Agent Event Stream</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ContactId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The identifier of the contact.'),
    }),
  )
  .output(DismissUserContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersInstanceIdUserIdStatus = os
  .route({
    method: 'PUT',
    path: '/users/{InstanceId}/{UserId}/status',
    description:
      '<p>Changes the current status of a user or agent in Amazon Connect. If the agent is currently handling a contact, this sets the agent\'s next status.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/metrics-agent-status.html">Agent status</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-next-status.html">Set your next status</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      AgentStatusId: type('string').describe('The identifier of the agent status.'),
    }),
  )
  .output(PutUserStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInstanceIdUserIdHierarchy = os
  .route({
    method: 'POST',
    path: '/users/{InstanceId}/{UserId}/hierarchy',
    description: 'Assigns the specified hierarchy group to the specified user.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'HierarchyGroupId?': type('string').describe('The identifier of the hierarchy group.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInstanceIdUserIdIdentityInfo = os
  .route({
    method: 'POST',
    path: '/users/{InstanceId}/{UserId}/identity-info',
    description:
      '<p>Updates the identity information for the specified user.</p> <important> <p>We strongly recommend limiting who has the ability to invoke <code>UpdateUserIdentityInfo</code>. Someone with that ability can change the login credentials of other users by changing their email address. This poses a security risk to your organization. They can change the email address of a user to the attacker\'s email address, and then reset the password through email. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-best-practices.html">Best Practices for Security Profiles</a> in the <i>Amazon Connect Administrator Guide</i>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      IdentityInfo: type({
        'FirstName?': type(AgentFirstNameSchema).and(
          type('unknown').describe(
            'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
          ),
        ),
        'LastName?': type(AgentLastNameSchema).and(
          type('unknown').describe(
            'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
          ),
        ),
        'Email?': type(EmailSchema).and(
          type('unknown').describe(
            'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
          ),
        ),
        'SecondaryEmail?': type(EmailSchema).and(
          type('unknown').describe(
            "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
          ),
        ),
        'Mobile?': type(PhoneNumberSchema).and(
          type('unknown').describe("The user's mobile number."),
        ),
      }).describe('Contains information about the identity of a user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInstanceIdUserIdPhoneConfig = os
  .route({
    method: 'POST',
    path: '/users/{InstanceId}/{UserId}/phone-config',
    description: 'Updates the phone configuration settings for the specified user.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      PhoneConfig: type({
        'PhoneType?': type(PhoneTypeSchema).and(type('unknown').describe('The phone type.')),
        'AutoAccept?': type(AutoAcceptSchema).and(
          type('unknown').describe('The Auto accept setting.'),
        ),
        'AfterContactWorkTimeLimit?': type(AfterContactWorkTimeLimitSchema).and(
          type('unknown').describe(
            '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
          ),
        ),
        'DeskPhoneNumber?': type(PhoneNumberSchema).and(
          type('unknown').describe("The phone number for the user's desk phone."),
        ),
      }).describe('Contains information about the phone configuration settings for a user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInstanceIdUserIdRoutingProfile = os
  .route({
    method: 'POST',
    path: '/users/{InstanceId}/{UserId}/routing-profile',
    description: 'Assigns the specified routing profile to the specified user.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string').describe(
        'The identifier of the routing profile for the user.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInstanceIdUserIdSecurityProfiles = os
  .route({
    method: 'POST',
    path: '/users/{InstanceId}/{UserId}/security-profiles',
    description: 'Assigns the specified security profiles to the specified user.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      SecurityProfileIds: type(type(SecurityProfileIdSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The identifiers of the security profiles for the user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
