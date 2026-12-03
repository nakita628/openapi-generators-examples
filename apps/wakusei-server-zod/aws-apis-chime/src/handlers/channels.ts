import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchCreateChannelMembershipResponseSchema,
  ChimeArnSchema,
  CreateChannelBanResponseSchema,
  CreateChannelMembershipResponseSchema,
  CreateChannelModeratorResponseSchema,
  CreateChannelResponseSchema,
  DescribeChannelBanResponseSchema,
  DescribeChannelMembershipForAppInstanceUserResponseSchema,
  DescribeChannelMembershipResponseSchema,
  DescribeChannelModeratedByAppInstanceUserResponseSchema,
  DescribeChannelModeratorResponseSchema,
  DescribeChannelResponseSchema,
  GetChannelMessageResponseSchema,
  ListChannelBansResponseSchema,
  ListChannelMembershipsResponseSchema,
  ListChannelMessagesResponseSchema,
  ListChannelModeratorsResponseSchema,
  RedactChannelMessageResponseSchema,
  SendChannelMessageResponseSchema,
  TagSchema,
  UpdateChannelMessageResponseSchema,
  UpdateChannelReadMarkerResponseSchema,
  UpdateChannelResponseSchema,
} from '../components'

export const postChannelsChannelArnMembershipsOperationBatchCreate = os
  .route({
    method: 'POST',
    path: '/channels/{channelArn}/memberships#operation=batch-create',
    description: 'Adds a specified number of users to a channel.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      operation: z.literal('batch-create'),
      Type: z
        .enum(['DEFAULT', 'HIDDEN'])
        .meta({
          description:
            'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
        })
        .exactOptional(),
      MemberArns: z
        .array(ChimeArnSchema)
        .min(1)
        .max(100)
        .meta({ description: 'The ARNs of the members you want to add to the channel.' }),
    }),
  )
  .output(BatchCreateChannelMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannels = os
  .route({
    method: 'POST',
    path: '/channels',
    description:
      "<p>Creates a channel to which you can add users and send messages.</p> <p> <b>Restriction</b>: You can't change a channel's privacy.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      AppInstanceArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600)
        .meta({ description: 'The ARN of the channel request.' }),
      Name: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the channel.' }),
      Mode: z
        .enum(['UNRESTRICTED', 'RESTRICTED'])
        .meta({
          description:
            'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
        })
        .exactOptional(),
      Privacy: z
        .enum(['PUBLIC', 'PRIVATE'])
        .meta({
          description:
            "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
        })
        .exactOptional(),
      Metadata: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(1024)
        .meta({ description: 'The metadata of the creation request. Limited to 1KB and UTF-8.' })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(2)
        .max(64)
        .meta({
          description: 'The client token for the request. An <code>Idempotency</code> token.',
        }),
      Tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'The tags for the creation request.' })
        .exactOptional(),
    }),
  )
  .output(CreateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnBans = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/bans',
    description:
      '<p>Lists all the users banned from a particular channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListChannelBansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelArnBans = os
  .route({
    method: 'POST',
    path: '/channels/{channelArn}/bans',
    description:
      "<p>Permanently bans a member from a channel. Moderators can't add banned members to a channel. To undo a ban, you first have to <code>DeleteChannelBan</code>, and then <code>CreateChannelMembership</code>. Bans are cleaned up when you delete users or channels.</p> <p>If you ban a user who is already part of a channel, that user is automatically kicked from the channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      MemberArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600)
        .meta({ description: 'The ARN of the member being banned.' }),
    }),
  )
  .output(CreateChannelBanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnMemberships = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/memberships',
    description:
      '<p>Lists all channel memberships in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      type: z.enum(['DEFAULT', 'HIDDEN']).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListChannelMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelArnMemberships = os
  .route({
    method: 'POST',
    path: '/channels/{channelArn}/memberships',
    description:
      '<p>Adds a user to a channel. The <code>InvitedBy</code> response field is derived from the request header. A channel member can:</p> <ul> <li> <p>List messages</p> </li> <li> <p>Send messages</p> </li> <li> <p>Receive messages</p> </li> <li> <p>Edit their own messages</p> </li> <li> <p>Leave the channel</p> </li> </ul> <p>Privacy settings impact this action as follows:</p> <ul> <li> <p>Public Channels: You do not need to be a member to list messages, but you must be a member to send messages.</p> </li> <li> <p>Private Channels: You must be a member to list or send messages.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      MemberArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600)
        .meta({ description: 'The ARN of the member you want to add to the channel.' }),
      Type: z
        .enum(['DEFAULT', 'HIDDEN'])
        .meta({
          description:
            'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
        }),
    }),
  )
  .output(CreateChannelMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnModerators = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/moderators',
    description:
      '<p>Lists all the moderators for a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListChannelModeratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelArnModerators = os
  .route({
    method: 'POST',
    path: '/channels/{channelArn}/moderators',
    description:
      '<p>Creates a new <code>ChannelModerator</code>. A channel moderator can:</p> <ul> <li> <p>Add and remove other members of the channel.</p> </li> <li> <p>Add and remove other moderators of the channel.</p> </li> <li> <p>Add and remove user bans for the channel.</p> </li> <li> <p>Redact messages in the channel.</p> </li> <li> <p>List messages in the channel.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      ChannelModeratorArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600)
        .meta({ description: 'The ARN of the moderator.' }),
    }),
  )
  .output(CreateChannelModeratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArn = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}',
    description:
      '<p>Returns the full details of a channel in an Amazon Chime <code>AppInstance</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .output(DescribeChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelArn = os
  .route({
    method: 'PUT',
    path: '/channels/{channelArn}',
    description:
      "<p>Update a channel's attributes.</p> <p> <b>Restriction</b>: You can't change a channel's privacy. </p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      Name: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the channel.' }),
      Mode: z
        .enum(['UNRESTRICTED', 'RESTRICTED'])
        .meta({ description: 'The mode of the update request.' }),
      Metadata: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(1024)
        .meta({ description: 'The metadata for the update request.' })
        .exactOptional(),
    }),
  )
  .output(UpdateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelArn = os
  .route({
    method: 'DELETE',
    path: '/channels/{channelArn}',
    description:
      '<p>Immediately makes a channel and its memberships inaccessible and marks them for deletion. This is an irreversible process.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnBansMemberArn = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/bans/{memberArn}',
    description:
      '<p>Returns the full details of a channel ban.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      memberArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .output(DescribeChannelBanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelArnBansMemberArn = os
  .route({
    method: 'DELETE',
    path: '/channels/{channelArn}/bans/{memberArn}',
    description:
      "<p>Removes a user from a channel's ban list.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      memberArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnMembershipsMemberArn = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/memberships/{memberArn}',
    description:
      "<p>Returns the full details of a user's channel membership.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      memberArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .output(DescribeChannelMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelArnMembershipsMemberArn = os
  .route({
    method: 'DELETE',
    path: '/channels/{channelArn}/memberships/{memberArn}',
    description:
      '<p>Removes a member from a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      memberArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/messages/{messageId}',
    description:
      '<p>Gets the full details of a channel message.</p> <note> <p>The x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      messageId: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(1)
        .max(128),
    }),
  )
  .output(GetChannelMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelArnMessagesMessageId = os
  .route({
    method: 'PUT',
    path: '/channels/{channelArn}/messages/{messageId}',
    description:
      '<p>Updates the content of a message.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      messageId: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(1)
        .max(128),
      Content: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(4096)
        .meta({ description: 'The content of the message being updated.' })
        .exactOptional(),
      Metadata: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(1024)
        .meta({ description: 'The metadata of the message being updated.' })
        .exactOptional(),
    }),
  )
  .output(UpdateChannelMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelArnMessagesMessageId = os
  .route({
    method: 'DELETE',
    path: '/channels/{channelArn}/messages/{messageId}',
    description:
      '<p>Deletes a channel message. Only admins can perform this action. Deletion makes messages inaccessible immediately. A background process deletes any revisions created by <code>UpdateChannelMessage</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      messageId: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnModeratorsChannelModeratorArn = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/moderators/{channelModeratorArn}',
    description:
      '<p>Returns the full details of a single ChannelModerator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      channelModeratorArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .output(DescribeChannelModeratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelArnModeratorsChannelModeratorArn = os
  .route({
    method: 'DELETE',
    path: '/channels/{channelArn}/moderators/{channelModeratorArn}',
    description:
      '<p>Deletes a channel moderator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      channelModeratorArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArn = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}#scope=app-instance-user-membership&app-instance-user-arn',
    description:
      '<p> Returns the details of a channel based on the membership of the specified <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      'app-instance-user-arn': z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      scope: z.literal('app-instance-user-membership'),
    }),
  )
  .output(DescribeChannelMembershipForAppInstanceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArn = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}#scope=app-instance-user-moderated-channel&app-instance-user-arn',
    description:
      '<p>Returns the full details of a channel moderated by the specified <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      'app-instance-user-arn': z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      scope: z.literal('app-instance-user-moderated-channel'),
    }),
  )
  .output(DescribeChannelModeratedByAppInstanceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelArnMessages = os
  .route({
    method: 'GET',
    path: '/channels/{channelArn}/messages',
    description:
      '<p>List all the messages in a channel. Returns a paginated list of <code>ChannelMessages</code>. By default, sorted by creation timestamp in descending order.</p> <note> <p>Redacted messages appear in the results as empty, since they are only redacted, not deleted. Deleted messages do not appear in the results. This action always returns the latest version of an edited message.</p> <p>Also, the x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      'sort-order': z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      'not-before': z.iso.datetime({ offset: true }).exactOptional(),
      'not-after': z.iso.datetime({ offset: true }).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListChannelMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelArnMessages = os
  .route({
    method: 'POST',
    path: '/channels/{channelArn}/messages',
    description:
      '<p>Sends a message to a particular channel that the member is a part of.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> <p>Also, <code>STANDARD</code> messages can contain 4KB of data and the 1KB of metadata. <code>CONTROL</code> messages can contain 30 bytes of data and no metadata.</p> </note>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      Content: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .meta({ description: 'The content of the message.' }),
      Type: z
        .enum(['STANDARD', 'CONTROL'])
        .meta({
          description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.',
        }),
      Persistence: z
        .enum(['PERSISTENT', 'NON_PERSISTENT'])
        .meta({
          description:
            'Boolean that controls whether the message is persisted on the back end. Required.',
        }),
      Metadata: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(1024)
        .meta({ description: 'The optional metadata for each message.' })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(2)
        .max(64)
        .meta({ description: 'The <code>Idempotency</code> token for each client request.' }),
    }),
  )
  .output(SendChannelMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelArnMessagesMessageIdOperationRedact = os
  .route({
    method: 'POST',
    path: '/channels/{channelArn}/messages/{messageId}#operation=redact',
    description:
      '<p>Redacts message content, but not metadata. The message exists in the back end, but the action returns null content, and the state shows as redacted.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      messageId: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(1)
        .max(128),
      operation: z.literal('redact'),
    }),
  )
  .output(RedactChannelMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelArnReadMarker = os
  .route({
    method: 'PUT',
    path: '/channels/{channelArn}/readMarker',
    description:
      '<p>The details of the time when a user last read messages in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .output(UpdateChannelReadMarkerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
