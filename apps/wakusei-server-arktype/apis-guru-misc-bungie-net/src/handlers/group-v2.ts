import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGroupV2GetAvailableAvatars = os
  .route({
    method: 'GET',
    path: '/GroupV2/GetAvailableAvatars/',
    tags: ['GroupV2'],
    description: 'Returns a list of all available group avatars for the signed-in user.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GetAvailableThemes = os
  .route({
    method: 'GET',
    path: '/GroupV2/GetAvailableThemes/',
    tags: ['GroupV2'],
    description: 'Returns a list of all available group themes.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GetUserClanInviteSettingMType = os
  .route({
    method: 'GET',
    path: '/GroupV2/GetUserClanInviteSetting/{mType}/',
    tags: ['GroupV2'],
    description:
      "Gets the state of the user's clan invite preferences for a particular membership type - true if they wish to be invited to clans, false otherwise.",
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      mType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2NameGroupNameGroupType = os
  .route({
    method: 'GET',
    path: '/GroupV2/Name/{groupName}/{groupType}/',
    tags: ['GroupV2'],
    description: 'Get information about a specific group with the given name and type.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupName: type('string'),
      groupType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2NameV2 = os
  .route({
    method: 'POST',
    path: '/GroupV2/NameV2/',
    tags: ['GroupV2'],
    description:
      'Get information about a specific group with the given name and type. The POST version.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2RecommendedGroupTypeCreateDateRange = os
  .route({
    method: 'POST',
    path: '/GroupV2/Recommended/{groupType}/{createDateRange}/',
    tags: ['GroupV2'],
    description:
      'Gets groups recommended for you based on the groups to whom those you follow belong.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      createDateRange: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2RecoverMembershipTypeMembershipIdGroupType = os
  .route({
    method: 'GET',
    path: '/GroupV2/Recover/{membershipType}/{membershipId}/{groupType}/',
    tags: ['GroupV2'],
    description:
      'Allows a founder to manually recover a group they can see in game but not on bungie.net',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2Search = os
  .route({
    method: 'POST',
    path: '/GroupV2/Search/',
    tags: ['GroupV2'],
    description: 'Search for Groups.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupType = os
  .route({
    method: 'GET',
    path: '/GroupV2/User/Potential/{membershipType}/{membershipId}/{filter}/{groupType}/',
    tags: ['GroupV2'],
    description:
      'Get information about the groups that a given member has applied to or been invited to.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      filter: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2UserMembershipTypeMembershipIdFilterGroupType = os
  .route({
    method: 'GET',
    path: '/GroupV2/User/{membershipType}/{membershipId}/{filter}/{groupType}/',
    tags: ['GroupV2'],
    description: 'Get information about the groups that a given member has joined.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      filter: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GroupId = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/',
    tags: ['GroupV2'],
    description: 'Get information about a specific group of the given ID.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNew = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Admin/AbdicateFoundership/{membershipType}/{founderIdNew}/',
    tags: ['GroupV2'],
    description:
      'An administrative method to allow the founder of a group or clan to give up their position to another admin permanently.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      founderIdNew: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GroupIdAdminsAndFounder = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/AdminsAndFounder/',
    tags: ['GroupV2'],
    description: 'Get the list of members in a given group who are of admin level or higher.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      currentpage: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GroupIdBanned = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/Banned/',
    tags: ['GroupV2'],
    description:
      'Get the list of banned members in a given group. Only accessible to group Admins and above. Not applicable to all groups. Check group features.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      currentpage: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdEdit = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Edit/',
    tags: ['GroupV2'],
    description:
      'Edit an existing group. You must have suitable permissions in the group to perform this operation. This latest revision will only edit the fields you pass in - pass null for properties you want to leave unaltered.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdEditClanBanner = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/EditClanBanner/',
    tags: ['GroupV2'],
    description:
      "Edit an existing group's clan banner. You must have suitable permissions in the group to perform this operation. All fields are required.",
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdEditFounderOptions = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/EditFounderOptions/',
    tags: ['GroupV2'],
    description:
      'Edit group options only available to a founder. You must have suitable permissions in the group to perform this operation.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GroupIdMembers = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/Members/',
    tags: ['GroupV2'],
    description: 'Get the list of members in a given group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      currentpage: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'memberType?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nameSearch?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersApproveMembershipTypeMembershipId = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/Approve/{membershipType}/{membershipId}/',
    tags: ['GroupV2'],
    description:
      'Approve the given membershipId to join the group/clan as long as they have applied.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersApproveAll = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/ApproveAll/',
    tags: ['GroupV2'],
    description: 'Approve all of the pending users for the given group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersApproveList = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/ApproveList/',
    tags: ['GroupV2'],
    description: 'Approve all of the pending users for the given group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersDenyAll = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/DenyAll/',
    tags: ['GroupV2'],
    description: 'Deny all of the pending users for the given group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersDenyList = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/DenyList/',
    tags: ['GroupV2'],
    description: 'Deny all of the pending users for the given group that match the passed-in .',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipId = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/IndividualInvite/{membershipType}/{membershipId}/',
    tags: ['GroupV2'],
    description: 'Invite a user to join this group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipId = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/IndividualInviteCancel/{membershipType}/{membershipId}/',
    tags: ['GroupV2'],
    description: 'Cancels a pending invitation to join a group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GroupIdMembersInvitedIndividuals = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/Members/InvitedIndividuals/',
    tags: ['GroupV2'],
    description: 'Get the list of users who have been invited into the group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      currentpage: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GroupIdMembersPending = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/Members/Pending/',
    tags: ['GroupV2'],
    description:
      'Get the list of users who are awaiting a decision on their application to join a given group. Modified to include application info.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      currentpage: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdBan = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Ban/',
    tags: ['GroupV2'],
    description:
      'Bans the requested member from the requested group for the specified period of time.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdKick = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Kick/',
    tags: ['GroupV2'],
    description:
      'Kick a member from the given group, forcing them to reapply if they wish to re-join the group. You must have suitable permissions in the group to perform this operation.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberType = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/SetMembershipType/{memberType}/',
    tags: ['GroupV2'],
    description:
      'Edit the membership type of a given member. You must have suitable permissions in the group to perform this operation.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      memberType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdUnban = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Unban/',
    tags: ['GroupV2'],
    description: 'Unbans the requested member, allowing them to re-apply for membership.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupV2GroupIdOptionalConversations = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/OptionalConversations/',
    tags: ['GroupV2'],
    description: 'Gets a list of available optional conversation channels and their settings.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdOptionalConversationsAdd = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/OptionalConversations/Add/',
    tags: ['GroupV2'],
    description:
      'Add a new optional conversation/chat channel. Requires admin permissions to the group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupV2GroupIdOptionalConversationsEditConversationId = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/OptionalConversations/Edit/{conversationId}/',
    tags: ['GroupV2'],
    description:
      'Edit the settings of an optional conversation/chat channel. Requires admin permissions to the group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      conversationId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
