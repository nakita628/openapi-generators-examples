import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssociatePhoneNumberWithUserResponseSchema,
  AssociateSigninDelegateGroupsWithAccountResponseSchema,
  BatchCreateRoomMembershipResponseSchema,
  BatchSuspendUserResponseSchema,
  BatchUnsuspendUserResponseSchema,
  BatchUpdateUserResponseSchema,
  BooleanSchema,
  ConversationRetentionSettingsSchema,
  CreateAccountResponseSchema,
  CreateBotResponseSchema,
  CreateRoomMembershipResponseSchema,
  CreateRoomResponseSchema,
  CreateUserResponseSchema,
  DeleteAccountResponseSchema,
  DisassociatePhoneNumberFromUserResponseSchema,
  DisassociateSigninDelegateGroupsFromAccountResponseSchema,
  EmailAddressSchema,
  GetAccountResponseSchema,
  GetAccountSettingsResponseSchema,
  GetBotResponseSchema,
  GetEventsConfigurationResponseSchema,
  GetRetentionSettingsResponseSchema,
  GetRoomResponseSchema,
  GetUserResponseSchema,
  GetUserSettingsResponseSchema,
  InviteUsersResponseSchema,
  ListAccountsResponseSchema,
  ListBotsResponseSchema,
  ListRoomMembershipsResponseSchema,
  ListRoomsResponseSchema,
  ListUsersResponseSchema,
  LogoutUserResponseSchema,
  MembershipItemSchema,
  NonEmptyStringSchema,
  PutEventsConfigurationResponseSchema,
  PutRetentionSettingsResponseSchema,
  RedactConversationMessageResponseSchema,
  RedactRoomMessageResponseSchema,
  RegenerateSecurityTokenResponseSchema,
  ResetPersonalPINResponseSchema,
  RoomRetentionSettingsSchema,
  SensitiveStringSchema,
  SigninDelegateGroupSchema,
  StringSchema,
  TelephonySettingsSchema,
  UpdateAccountResponseSchema,
  UpdateAccountSettingsResponseSchema,
  UpdateBotResponseSchema,
  UpdateRoomMembershipResponseSchema,
  UpdateRoomResponseSchema,
  UpdateUserRequestItemSchema,
  UpdateUserResponseSchema,
} from '../components'

export const postAccountsAccountIdUsersUserIdOperationAssociatePhoneNumber = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users/{userId}#operation=associate-phone-number',
    description: 'Associates a phone number with the specified Amazon Chime user.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string'),
      userId: type('string'),
      operation: type("'associate-phone-number'"),
      E164PhoneNumber: type('string')
        .and(/^\+?[1-9]\d{1,14}$/)
        .describe('The phone number, in E.164 format.'),
    }),
  )
  .output(AssociatePhoneNumberWithUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdOperationAssociateSigninDelegateGroups = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}#operation=associate-signin-delegate-groups',
    description:
      'Associates the specified sign-in delegate groups with the specified Amazon Chime account.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      operation: type("'associate-signin-delegate-groups'"),
      SigninDelegateGroups: type(SigninDelegateGroupSchema)
        .array()
        .describe('The sign-in delegate groups.'),
    }),
  )
  .output(AssociateSigninDelegateGroupsWithAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreate = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/rooms/{roomId}/memberships#operation=batch-create',
    description:
      'Adds up to 50 members to a chat room in an Amazon Chime Enterprise account. Members can be users or bots. The member role designates whether the member is a chat room administrator or a general chat room member.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      roomId: type('string').and(/.*\S.*/),
      operation: type("'batch-create'"),
      MembershipItemList: type(type(MembershipItemSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('The list of membership items.'),
    }),
  )
  .output(BatchCreateRoomMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersOperationSuspend = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users#operation=suspend',
    description:
      '<p>Suspends up to 50 users from a <code>Team</code> or <code>EnterpriseLWA</code> Amazon Chime account. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.</p> <p>Users suspended from a <code>Team</code> account are disassociated from the account,but they can continue to use Amazon Chime as free users. To remove the suspension from suspended <code>Team</code> account users, invite them to the <code>Team</code> account again. You can use the <a>InviteUsers</a> action to do so.</p> <p>Users suspended from an <code>EnterpriseLWA</code> account are immediately signed out of Amazon Chime and can no longer sign in. To remove the suspension from suspended <code>EnterpriseLWA</code> account users, use the <a>BatchUnsuspendUser</a> action.</p> <p> To sign out users without suspending them, use the <a>LogoutUser</a> action. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      operation: type("'suspend'"),
      UserIdList: type(type(NonEmptyStringSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('The request containing the user IDs to suspend.'),
    }),
  )
  .output(BatchSuspendUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersOperationUnsuspend = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users#operation=unsuspend',
    description:
      '<p>Removes the suspension from up to 50 previously suspended users for the specified Amazon Chime <code>EnterpriseLWA</code> account. Only users on <code>EnterpriseLWA</code> accounts can be unsuspended using this action. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html"> Managing Your Amazon Chime Accounts </a> in the account types, in the <i>Amazon Chime Administration Guide</i>. </p> <p> Previously suspended users who are unsuspended using this action are returned to <code>Registered</code> status. Users who are not previously suspended are ignored. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      operation: type("'unsuspend'"),
      UserIdList: type(type(NonEmptyStringSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('The request containing the user IDs to unsuspend.'),
    }),
  )
  .output(BatchUnsuspendUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdUsers = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/users',
    description:
      'Lists the users that belong to the specified Amazon Chime account. You can specify an email address to list only the user that the email address belongs to.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      'user-email?': type('string').and(/.+@.+\..+/),
      'user-type?': type("'PrivateUser' | 'SharedDevice'"),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'next-token?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsers = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users',
    description:
      'Updates user details within the <a>UpdateUserRequestItem</a> object for up to 20 users for the specified Amazon Chime account. Currently, only <code>LicenseType</code> updates are supported for this action.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      UpdateUserRequestItems: type(type(UpdateUserRequestItemSchema).array())
        .and(type('unknown[] <= 20'))
        .describe('The request containing the user IDs and details to update.'),
    }),
  )
  .output(BatchUpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    description:
      "Lists the Amazon Chime accounts under the administrator's AWS account. You can filter accounts by account name prefix. To find out which Amazon Chime account a user belongs to, you can filter by the user's email address, which returns one account result.",
    successDescription: 'Success',
  })
  .input(
    type({
      'name?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'user-email?': type('string').and(/.+@.+\..+/),
      'next-token?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    description:
      'Creates an Amazon Chime account under the administrator\'s AWS account. Only <code>Team</code> account types are currently supported for this action. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the Amazon Chime account.'),
    }),
  )
  .output(CreateAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdBots = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/bots',
    description:
      "Lists the bots associated with the administrator's Amazon Chime Enterprise account ID.",
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'next-token?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListBotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdBots = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/bots',
    description: 'Creates a bot for an Amazon Chime Enterprise account.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      DisplayName: type('string').describe('The bot display name.'),
      'Domain?': type('string')
        .and(/.*\S.*/)
        .describe('The domain of the Amazon Chime Enterprise account.'),
    }),
  )
  .output(CreateBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdRooms = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/rooms',
    description:
      'Lists the room details for the specified Amazon Chime Enterprise account. Optionally, filter the results by a member ID (user ID or bot ID) to see a list of rooms that the member belongs to.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      'member-id?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'next-token?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListRoomsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdRooms = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/rooms',
    description: 'Creates a chat room for the specified Amazon Chime Enterprise account.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      Name: type('string').describe('The room name.'),
      'ClientRequestToken?': type('string')
        .and(/[-_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The idempotency token for the request.'),
    }),
  )
  .output(CreateRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdRoomsRoomIdMemberships = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/rooms/{roomId}/memberships',
    description:
      "Lists the membership details for the specified room in an Amazon Chime Enterprise account, such as the members' IDs, email addresses, and names.",
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      roomId: type('string').and(/.*\S.*/),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'next-token?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListRoomMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdRoomsRoomIdMemberships = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/rooms/{roomId}/memberships',
    description:
      'Adds a member to a chat room in an Amazon Chime Enterprise account. A member can be either a user or a bot. The member role designates whether the member is a chat room administrator or a general chat room member.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      roomId: type('string').and(/.*\S.*/),
      MemberId: type('string')
        .and(/.*\S.*/)
        .describe('The Amazon Chime member ID (user ID or bot ID).'),
      'Role?': type("'Administrator' | 'Member'").describe('The role of the member.'),
    }),
  )
  .output(CreateRoomMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersOperationCreate = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users#operation=create',
    description: 'Creates a user under the specified Amazon Chime account.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      operation: type("'create'"),
      'Username?': type('string').describe('The user name.'),
      'Email?': type('string')
        .and(/.+@.+\..+/)
        .describe("The user's email address."),
      'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
    }),
  )
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}',
    description:
      'Retrieves details for the specified Amazon Chime account, such as account type and supported licenses.',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/) }))
  .output(GetAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountId = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}',
    description:
      'Updates account details for the specified Amazon Chime account. Currently, only account name and default license updates are supported for this action.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      'Name?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name for the specified Amazon Chime account.'),
      'DefaultLicense?': type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'").describe(
        'The default license applied when you add users to an Amazon Chime account.',
      ),
    }),
  )
  .output(UpdateAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountId}',
    description:
      '<p>Deletes the specified Amazon Chime account. You must suspend all users before deleting <code>Team</code> account. You can use the <a>BatchSuspendUser</a> action to dodo.</p> <p>For <code>EnterpriseLWA</code> and <code>EnterpriseAD</code> accounts, you must release the claimed domains for your Amazon Chime account before deletion. As soon as you release the domain, all users under that account are suspended.</p> <p>Deleted accounts appear in your <code>Disabled</code> accounts list for 90 days. To restore deleted account from your <code>Disabled</code> accounts list, you must contact AWS Support.</p> <p>After 90 days, deleted accounts are permanently removed from your <code>Disabled</code> accounts list.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/) }))
  .output(DeleteAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdBotsBotIdEventsConfiguration = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/bots/{botId}/events-configuration',
    description:
      'Gets details for an events configuration that allows a bot to receive outgoing events, such as an HTTPS endpoint or Lambda function ARN.',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }))
  .output(GetEventsConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountIdBotsBotIdEventsConfiguration = os
  .route({
    method: 'PUT',
    path: '/accounts/{accountId}/bots/{botId}/events-configuration',
    description:
      'Creates an events configuration that allows a bot to receive outgoing events sent by Amazon Chime. Choose either an HTTPS endpoint or a Lambda function ARN. For more information, see <a>Bot</a>.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      botId: type('string').and(/.*\S.*/),
      'OutboundEventsHTTPSEndpoint?': type('string').describe(
        'HTTPS endpoint that allows the bot to receive outgoing events.',
      ),
      'LambdaFunctionArn?': type('string').describe(
        'Lambda function ARN that allows the bot to receive outgoing events.',
      ),
    }),
  )
  .output(PutEventsConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdBotsBotIdEventsConfiguration = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountId}/bots/{botId}/events-configuration',
    description: 'Deletes the events configuration that allows a bot to receive outgoing events.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdRoomsRoomId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/rooms/{roomId}',
    description:
      'Retrieves room details, such as the room name, for a room in an Amazon Chime Enterprise account.',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }))
  .output(GetRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdRoomsRoomId = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/rooms/{roomId}',
    description:
      'Updates room details, such as the room name, for a room in an Amazon Chime Enterprise account.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      roomId: type('string').and(/.*\S.*/),
      'Name?': type('string').describe('The room name.'),
    }),
  )
  .output(UpdateRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdRoomsRoomId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountId}/rooms/{roomId}',
    description: 'Deletes a chat room in an Amazon Chime Enterprise account.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdRoomsRoomIdMembershipsMemberId = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
    description:
      'Updates room membership details, such as the member role, for a room in an Amazon Chime Enterprise account. The member role designates whether the member is a chat room administrator or a general chat room member. The member role can be updated only for user IDs.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      roomId: type('string').and(/.*\S.*/),
      memberId: type('string').and(/.*\S.*/),
      'Role?': type("'Administrator' | 'Member'").describe('The role of the member.'),
    }),
  )
  .output(UpdateRoomMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdRoomsRoomIdMembershipsMemberId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
    description: 'Removes a member from a chat room in an Amazon Chime Enterprise account.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      roomId: type('string').and(/.*\S.*/),
      memberId: type('string').and(/.*\S.*/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumber = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users/{userId}#operation=disassociate-phone-number',
    description:
      'Disassociates the primary provisioned phone number from the specified Amazon Chime user.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string'),
      userId: type('string'),
      operation: type("'disassociate-phone-number'"),
    }),
  )
  .output(DisassociatePhoneNumberFromUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdOperationDisassociateSigninDelegateGroups = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}#operation=disassociate-signin-delegate-groups',
    description:
      'Disassociates the specified sign-in delegate groups from the specified Amazon Chime account.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      operation: type("'disassociate-signin-delegate-groups'"),
      GroupNames: type(type(StringSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The sign-in delegate group names.'),
    }),
  )
  .output(DisassociateSigninDelegateGroupsFromAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdSettings = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/settings',
    description:
      'Retrieves account settings for the specified Amazon Chime account ID, such as remote control and dialout settings. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>. ',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/) }))
  .output(GetAccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountIdSettings = os
  .route({
    method: 'PUT',
    path: '/accounts/{accountId}/settings',
    description:
      'Updates the settings for the specified Amazon Chime account. You can update settings for remote control of shared screens, or for the dial-out option. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      AccountSettings: type({
        'DisableRemoteControl?': type(BooleanSchema).and(
          type('unknown').describe(
            'Setting that stops or starts remote control of shared screens during meetings.',
          ),
        ),
        'EnableDialOut?': type(BooleanSchema).and(
          type('unknown').describe(
            'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
          ),
        ),
      }).describe(
        'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
      ),
    }),
  )
  .output(UpdateAccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdBotsBotId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/bots/{botId}',
    description:
      'Retrieves details for the specified bot, such as bot email address, bot type, status, and display name.',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }))
  .output(GetBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdBotsBotId = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/bots/{botId}',
    description:
      'Updates the status of the specified bot, such as starting or stopping the bot from running in your Amazon Chime Enterprise account.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      botId: type('string').and(/.*\S.*/),
      'Disabled?': type('boolean').describe(
        'When true, stops the specified bot from running in your account.',
      ),
    }),
  )
  .output(UpdateBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdRetentionSettings = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/retention-settings',
    description:
      ' Gets the retention settings for the specified Amazon Chime Enterprise account. For more information about retention settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/chat-retention.html">Managing Chat Retention Policies</a> in the <i>Amazon Chime Administration Guide</i>. ',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/) }))
  .output(GetRetentionSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountIdRetentionSettings = os
  .route({
    method: 'PUT',
    path: '/accounts/{accountId}/retention-settings',
    description:
      '<p> Puts retention settings for the specified Amazon Chime Enterprise account. We recommend using AWS CloudTrail to monitor usage of this API for your account. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ag/cloudtrail.html">Logging Amazon Chime API Calls with AWS CloudTrail</a> in the <i>Amazon Chime Administration Guide</i>.</p> <p> To turn off existing retention settings, remove the number of days from the corresponding <b>RetentionDays</b> field in the <b>RetentionSettings</b> object. For more information about retention settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/chat-retention.html">Managing Chat Retention Policies</a> in the <i>Amazon Chime Administration Guide</i>.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      RetentionSettings: type({
        'RoomRetentionSettings?': type(RoomRetentionSettingsSchema).and(
          type('unknown').describe('The chat room retention settings.'),
        ),
        'ConversationRetentionSettings?': type(ConversationRetentionSettingsSchema).and(
          type('unknown').describe('The chat conversation retention settings.'),
        ),
      }).describe(
        'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
      ),
    }),
  )
  .output(PutRetentionSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/users/{userId}',
    description:
      '<p>Retrieves details for the specified user ID, such as primary email address, license type,and personal meeting PIN.</p> <p> To retrieve user details with an email address instead of a user ID, use the <a>ListUsers</a> action, and then filter by email address. </p>',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string').and(/.*\S.*/), userId: type('string').and(/.*\S.*/) }))
  .output(GetUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersUserId = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users/{userId}',
    description:
      'Updates user details for a specified user ID. Currently, only <code>LicenseType</code> updates are supported for this action.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      userId: type('string').and(/.*\S.*/),
      'LicenseType?': type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'").describe(
        'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
      ),
      'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
      'AlexaForBusinessMetadata?': type({
        'IsAlexaForBusinessEnabled?': type(BooleanSchema).and(
          type('unknown').describe('Starts or stops Alexa for Business.'),
        ),
        'AlexaForBusinessRoomArn?': type(SensitiveStringSchema).and(
          type('unknown').describe('The ARN of the room resource.'),
        ),
      }).describe(
        'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
      ),
    }),
  )
  .output(UpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdUsersUserIdSettings = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/users/{userId}/settings',
    description:
      'Retrieves settings for the specified user ID, such as any associated phone number settings.',
    successDescription: 'Success',
  })
  .input(type({ accountId: type('string'), userId: type('string') }))
  .output(GetUserSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountIdUsersUserIdSettings = os
  .route({
    method: 'PUT',
    path: '/accounts/{accountId}/users/{userId}/settings',
    description: 'Updates the settings for the specified user, such as phone number settings.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string'),
      userId: type('string'),
      UserSettings: type({
        'Telephony?': type(TelephonySettingsSchema).and(
          type('unknown').describe('The telephony settings associated with the user.'),
        ),
      }).describe(
        'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersOperationAdd = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users#operation=add',
    description:
      'Sends email to a maximum of 50 users, inviting them to the specified Amazon Chime <code>Team</code> account. Only <code>Team</code> account types are currently supported for this action.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      operation: type("'add'"),
      UserEmailList: type(type(EmailAddressSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('The user email addresses to which to send the email invitation.'),
      'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
    }),
  )
  .output(InviteUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersUserIdOperationLogout = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users/{userId}#operation=logout',
    description:
      'Logs out the specified user from all of the devices they are currently logged into.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      userId: type('string').and(/.*\S.*/),
      operation: type("'logout'"),
    }),
  )
  .output(LogoutUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedact = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/conversations/{conversationId}/messages/{messageId}#operation=redact',
    description: 'Redacts the specified message from the specified Amazon Chime conversation.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      conversationId: type('string').and(/.*\S.*/),
      messageId: type('string').and(/.*\S.*/),
      operation: type("'redact'"),
    }),
  )
  .output(RedactConversationMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedact = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/rooms/{roomId}/messages/{messageId}#operation=redact',
    description: 'Redacts the specified message from the specified Amazon Chime channel.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      roomId: type('string').and(/.*\S.*/),
      messageId: type('string').and(/.*\S.*/),
      operation: type("'redact'"),
    }),
  )
  .output(RedactRoomMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdBotsBotIdOperationRegenerateSecurityToken = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/bots/{botId}#operation=regenerate-security-token',
    description: 'Regenerates the security token for a bot.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      botId: type('string').and(/.*\S.*/),
      operation: type("'regenerate-security-token'"),
    }),
  )
  .output(RegenerateSecurityTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdUsersUserIdOperationResetPersonalPin = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/users/{userId}#operation=reset-personal-pin',
    description:
      'Resets the personal meeting PIN for the specified user on an Amazon Chime account. Returns the <a>User</a> object with the updated personal meeting PIN.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string').and(/.*\S.*/),
      userId: type('string').and(/.*\S.*/),
      operation: type("'reset-personal-pin'"),
    }),
  )
  .output(ResetPersonalPINResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
