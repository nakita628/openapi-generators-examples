import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachmentSchema, SubscriptionSchema, XmppFederationSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1ChannelsCreate: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the channel.' }),
        members: z
          .array(z.string())
          .meta({
            description: 'An array of the users to be added to the channel when it is created.',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({
            description: 'Set if the channel is read only or not. It is `false` by default.',
          })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .meta({
            description:
              'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
          })
          .exactOptional(),
        extraData: z
          .strictObject({
            broadcast: z
              .boolean()
              .meta({ description: 'Whether the channel should be a broadcast room.' })
              .exactOptional(),
            encrypted: z
              .boolean()
              .meta({ description: 'Whether the channel should be encrypted.' })
              .exactOptional(),
            teamId: z
              .string()
              .meta({
                description:
                  'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
              })
              .exactOptional(),
            topic: z.string().meta({ description: 'The topic of the channel.' }).exactOptional(),
            federated: z
              .boolean()
              .meta({ description: 'Whether the channel should be federated (Matrix federation).' })
              .exactOptional(),
          })
          .meta({
            description:
              "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddAll: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        activeUsersOnly: z
          .boolean()
          .meta({ description: 'Add only active users. It is `false` by default.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddLeader: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z.string().meta({ description: 'The ID of the user to be made leader.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddModerator: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z
          .string()
          .meta({ description: 'The user ID that you want to set as the moderator.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddOwner: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z
          .string()
          .meta({ description: 'The user ID that you want to set as the channel owner.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsAnonymousread: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
              blocks: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    blockId: z.string().exactOptional(),
                    callId: z.string().exactOptional(),
                    appId: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              rid: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              attachments: z.array(AttachmentSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsArchive: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID that you want to archive.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsClose: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({ description: 'The channel ID that you want to close from your list.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsCounters: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['RtycPC29hqLJfT9xj'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        joined: z.boolean().exactOptional(),
        members: z.int().exactOptional(),
        unreads: z.int().exactOptional(),
        unreadsFrom: z.string().exactOptional(),
        msgs: z.int().exactOptional(),
        latest: z.string().exactOptional(),
        userMentions: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsDelete: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              'Enter the room ID. This parameter is required if no `roomName` is provided.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['general'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsFiles: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              store: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              identify: z
                .object({
                  format: z.string().exactOptional(),
                  size: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              complete: z.boolean().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              uploading: z.boolean().exactOptional(),
              url: z.string().exactOptional(),
              typeGroup: z.string().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsHistory: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.boolean().exactOptional(),
        showThreadMessages: z.boolean().exactOptional(),
        unreads: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              store: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              identify: z
                .object({
                  format: z.string().exactOptional(),
                  size: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              complete: z.boolean().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              uploading: z.boolean().exactOptional(),
              url: z.string().exactOptional(),
              typeGroup: z.string().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsInfo: t.procedure
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsInvite: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The channel's ID. This parameter is required if no `roomName` is provided.",
            examples: ['nSYqWzZ4GsKTX4dyK'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              "The channel's name. This parameter is required if no `roomId` is provided.",
            examples: ['general'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
            examples: [['john.doe', 'jane.doe']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            federated: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                groupable: z.boolean().exactOptional(),
                blocks: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      blockId: z.string().exactOptional(),
                      callId: z.string().exactOptional(),
                      appId: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                rid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsJoin: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        joinCode: z
          .string()
          .meta({
            description:
              "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsKick: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: 'The id of the user to be removed.' }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsLeave: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The channel ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsListJoined: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              topic: z.string().exactOptional(),
              muted: z.array(z.object({})).exactOptional(),
              unmuted: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsList: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              topic: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        text: z
                          .object({
                            type: z.string().exactOptional(),
                            text: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        blockId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                        elements: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              text: z.string().exactOptional(),
                              emoji: z.boolean().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  editedAt: z.string().exactOptional(),
                  editedBy: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
              description: z.string().exactOptional(),
              federated: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsMembers: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        status: z
          .array(z.string())
          .meta({ examples: ["['online', 'away']"] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['my-nickname'] })
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              name: z.string().exactOptional(),
              nickname: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsMessages: t.procedure
    .input(
      z.object({
        roomId: z.string(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        offset: z.int().exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              replies: z.array(z.string()).exactOptional(),
              tcount: z.int().exactOptional(),
              tlm: z.string().exactOptional(),
              attachments: z.array(AttachmentSchema).exactOptional(),
              editedAt: z.string().exactOptional(),
              editedBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              reactions: z.object({}).exactOptional(),
              t: z.string().exactOptional(),
              _hidden: z.boolean().exactOptional(),
              parent: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsModerators: t.procedure
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        moderators: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsOnline: t.procedure
    .input(z.object({ _id: z.string().meta({ examples: ['5HmCfpoB7jp2uibTC'] }) }))
    .output(
      z.object({
        online: z
          .array(
            z.object({ _id: z.string().exactOptional(), username: z.string().exactOptional() }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsOpen: t.procedure
    .input(z.object({ roomId: z.string().meta({ description: "The channel's ID." }) }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveLeader: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveModerator: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveOwner: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRename: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        name: z
          .string()
          .meta({
            description: 'The new name of the channel. It can not be the same as the current name.',
          }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsRoles: t.procedure
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        roles: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetAnnouncement: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        announcement: z.string().meta({ description: 'The announcement to set for the channel.' }),
      }),
    )
    .output(
      z.object({ announcement: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetCustomFields: t.procedure
    .input(
      z
        .looseObject({
          roomId: z
            .string()
            .meta({
              description:
                "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
            }),
          customFields: z
            .object({ organization: z.string().exactOptional() })
            .meta({ description: 'The custom fields to set for the channel.' }),
        })
        .refine((val) => ['organization'].every((key) => key in val)),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({ organization: z.string().exactOptional() }).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
            announcement: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetDefault: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        default: z
          .boolean()
          .meta({ description: 'Boolean of whether the room is default or not.' }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
            default: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetDescription: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        description: z.string().meta({ description: 'The description to set for the channel.' }),
      }),
    )
    .output(
      z.object({ description: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetJoinCode: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        joinCode: z
          .string()
          .meta({
            description: 'The join code that will be required for any user to join this channel.',
          }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({ organization: z.string().exactOptional() }).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
            announcement: z.string().exactOptional(),
            description: z.string().exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetPurpose: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        purpose: z.string().meta({ description: 'The description to set for the channel.' }),
      }),
    )
    .output(z.object({ purpose: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetReadOnly: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        readOnly: z
          .boolean()
          .meta({ description: 'Boolean of whether the room is read-only or not.' }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetTopic: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        topic: z.string().meta({ description: "The channel's topic" }),
      }),
    )
    .output(z.object({ topic: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetType: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
          }),
        type: z
          .string()
          .meta({
            description:
              "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
          }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsUnarchive: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The channel ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsGetAllUserMentionsByChannel: t.procedure
    .input(
      z.object({
        roomId: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        mentions: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z
                .array(
                  z.object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z
                            .object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsGetIntegrations: t.procedure
    .input(
      z.object({
        roomId: z.string(),
        offset: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        integrations: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              username: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              avatar: z.string().exactOptional(),
              name: z.string().exactOptional(),
              triggerWords: z.array(z.string()).exactOptional(),
              urls: z.array(z.string()).exactOptional(),
              token: z.string().exactOptional(),
              script: z.string().exactOptional(),
              scriptEnabled: z.boolean().exactOptional(),
              impersonateUser: z.boolean().exactOptional(),
              scriptCompiled: z.string().exactOptional(),
              scriptError: z.string().exactOptional(),
              type: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              channel: z.array(z.object({})).exactOptional(),
              _createdAt: z.string().exactOptional(),
              _createdBy: z
                .object({ username: z.string().exactOptional(), _id: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsConvertToTeam: t.procedure
    .input(z.xor([z.any(), z.any()]))
    .output(
      z.object({
        team: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveNotification: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        notifications: z
          .object({
            desktopNotifications: z
              .string()
              .meta({
                description:
                  'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            disableNotifications: z
              .string()
              .meta({
                description:
                  "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
              })
              .exactOptional(),
            emailNotifications: z
              .string()
              .meta({
                description:
                  'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            audioNotificationValue: z
              .string()
              .meta({ description: 'The value for audio notification sound.' })
              .exactOptional(),
            desktopNotificationDuration: z
              .string()
              .meta({ description: 'The value for desktop notification duration.' })
              .exactOptional(),
            audioNotifications: z
              .string()
              .meta({
                description:
                  'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            unreadAlert: z
              .string()
              .meta({
                description:
                  'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            hideUnreadStatus: z
              .string()
              .meta({
                description:
                  'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
              })
              .exactOptional(),
            mobilePushNotifications: z
              .string()
              .meta({
                description:
                  'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
          })
          .meta({ description: 'The object that contains the following parameters.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveDraft: t.procedure
    .input(
      z.strictObject({
        rid: z.string().min(1).meta({ description: 'The room ID.' }),
        draft: z
          .string()
          .meta({ description: 'The draft text. Send an empty string to clear the draft.' }),
        tmid: z
          .string()
          .regex(/^[^.$]+$/)
          .min(1)
          .meta({
            description:
              "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAdminRooms: t.procedure
    .input(
      z.object({
        types: z.array(z.string()).exactOptional(),
        filter: z.string().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              topic: z.string().exactOptional(),
              announcement: z.string().exactOptional(),
              customFields: z
                .object({})
                .meta({ description: 'The custom fields set on the room.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsCleanHistory: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        latest: z.string().meta({ description: 'The end of time range of messages.' }),
        oldest: z.string().meta({ description: 'The start of the time range of messages.' }),
        inclusive: z
          .boolean()
          .meta({
            description:
              'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
          })
          .exactOptional(),
        excludePinned: z
          .boolean()
          .meta({
            description:
              'Whether pinned messages should be deleted. By default, the value is false.',
          })
          .exactOptional(),
        filesOnly: z
          .boolean()
          .meta({
            description:
              'Whether to only delete files and keep messages intact. By default, the value is false.',
          })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({
            description:
              'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description: 'The amount of messages to prune. By default, the value is 0 (all).',
          })
          .exactOptional(),
        ignoreDiscussion: z
          .boolean()
          .default(false)
          .meta({
            description: "If true, discussions aren't pruned. By default, the value is false.",
          })
          .exactOptional(),
        ignoreDiscussionOrigin: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
          })
          .exactOptional(),
        ignoreThreads: z
          .boolean()
          .default(false)
          .meta({ description: "If true, threads aren't pruned. By default, the value is false." })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsHistory: t.procedure
    .input(
      z.object({
        roomId: z.string(),
        count: z.int().min(1).default(20).exactOptional(),
        previous: z.string().exactOptional(),
        next: z.string().exactOptional(),
        aroundId: z.string().exactOptional(),
        lastSeen: z.iso.datetime({ offset: true }).exactOptional(),
        showThreadMessages: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
            }),
          )
          .meta({ description: 'The messages, ordered newest first.' })
          .exactOptional(),
        cursor: z
          .object({
            next: z
              .string()
              .nullable()
              .meta({ description: 'The cursor for newer messages, or `null` if there are none.' })
              .exactOptional(),
            previous: z
              .string()
              .nullable()
              .meta({ description: 'The cursor for older messages, or `null` if there are none.' })
              .exactOptional(),
          })
          .exactOptional(),
        firstUnread: z
          .object({})
          .meta({
            description:
              'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
          })
          .exactOptional(),
        unreadNotLoaded: z
          .int()
          .meta({
            description:
              'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsInfo: t.procedure
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            t: z.string().exactOptional(),
            name: z.string().exactOptional(),
            usernames: z.array(z.object({})).exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            default: z.boolean().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                alias: z.string().nullable().exactOptional(),
                attachments: z.array(z.object({})).exactOptional(),
                file: z
                  .object({
                    _id: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                  })
                  .exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                groupable: z.boolean().exactOptional(),
                drid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        classificationBanner: z
          .object({
            style: z.literal('classic').exactOptional(),
            uppercase: z.boolean().exactOptional(),
            monospace: z.boolean().exactOptional(),
            text: z
              .string()
              .meta({ description: 'The banner text shown in the room.' })
              .exactOptional(),
            segments: z
              .array(
                z.object({
                  attrId: z
                    .string()
                    .meta({
                      description: 'The `id` of the attribute entry in the banner configuration.',
                    })
                    .exactOptional(),
                  text: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
              })
              .exactOptional(),
            backgroundColor: z
              .string()
              .meta({ description: 'The banner background color, in `#RRGGBB` format.' })
              .exactOptional(),
            color: z
              .string()
              .meta({ description: 'The banner text color, in `#RRGGBB` format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
          })
          .exactOptional(),
        abacRequiredAttributes: z
          .array(z.string())
          .meta({
            description:
              'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsGetDiscussions: t.procedure
    .input(
      z.object({
        roomName: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        discussions: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              topic: z.string().exactOptional(),
              prid: z.string().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsGet: t.procedure
    .input(z.object({ updatedSince: z.string().exactOptional() }))
    .output(
      z.object({
        update: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              t: z.string().exactOptional(),
              name: z.string().exactOptional(),
              usernames: z.array(z.string()).exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              default: z.boolean().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  alias: z.string().nullable().exactOptional(),
                  attachments: z.array(AttachmentSchema).exactOptional(),
                  file: z
                    .object({
                      _id: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      type: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  drid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z
                    .array(
                      z.object({
                        url: z.string().exactOptional(),
                        meta: z.object({}).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
              uids: z.array(z.string()).exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        remove: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsJoin: t.procedure
    .input(
      z.xor([
        z.strictObject({
          roomId: z
            .string()
            .meta({
              description: 'The ID of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          joinCode: z
            .string()
            .meta({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              examples: ['1234'],
            })
            .exactOptional(),
        }),
        z.strictObject({
          roomName: z
            .string()
            .meta({
              description: 'The name of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['general'],
            }),
          joinCode: z
            .string()
            .meta({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              examples: ['1234'],
            })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsLeave: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsDelete: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to delete.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsFavorite: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
          }),
        favorite: z
          .boolean()
          .meta({ description: 'A boolean to mark the room as favourite or not.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteAvailableForTeams: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteChannelAndPrivate: t.procedure
    .input(z.object({ selector: z.string().meta({ examples: ['{"name":"ran"}'] }) }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteAdminRooms: t.procedure
    .input(z.object({ selector: z.string().meta({ examples: ['{"name":"ran"}'] }) }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAdminRoomsGetRoom: t.procedure
    .input(z.object({ rid: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        fname: z.string().exactOptional(),
        t: z.string().exactOptional(),
        msgs: z.int().exactOptional(),
        usersCount: z.int().exactOptional(),
        u: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        ro: z.boolean().exactOptional(),
        default: z.boolean().exactOptional(),
        customFields: z
          .object({})
          .meta({ description: 'The custom fields set on the room.' })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveRoomSettings: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        roomName: z.string().meta({ description: 'The name of the room.' }).exactOptional(),
        roomDescription: z
          .string()
          .meta({ description: 'The description of the room.' })
          .exactOptional(),
        roomAvatar: z.string().meta({ description: 'The base64 image.' }).exactOptional(),
        featured: z
          .boolean()
          .meta({ description: 'Whether the room is featured or not.' })
          .exactOptional(),
        roomTopic: z.string().meta({ description: 'The topic of the room.' }).exactOptional(),
        roomAnnouncement: z
          .string()
          .meta({ description: 'The announcement of the room.' })
          .exactOptional(),
        roomCustomFields: z
          .object({})
          .meta({ description: 'An object of the custom fields of the room.' })
          .exactOptional(),
        roomType: z
          .string()
          .meta({
            description:
              'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({ description: 'Whether the room is read-only or not.' })
          .exactOptional(),
        reactWhenReadOnly: z
          .boolean()
          .meta({ description: 'Whether users can react when the room is read-only.' })
          .exactOptional(),
        systemMessages: z
          .array(z.string())
          .meta({ description: 'The system messages that the room supports.' })
          .exactOptional(),
        default: z
          .boolean()
          .meta({ description: 'Whether the room is the default room or not.' })
          .exactOptional(),
        joinCode: z.string().meta({ description: 'The join code of the room.' }).exactOptional(),
        streamingOptions: z
          .object({})
          .meta({ description: 'The streaming options of the room.' })
          .exactOptional(),
        retentionEnabled: z
          .boolean()
          .meta({ description: 'Whether retention is enabled for the room or not.' })
          .exactOptional(),
        retentionMaxAge: z
          .string()
          .meta({
            description: 'The maximum age (in days) of messages to be retained in the room.',
          })
          .exactOptional(),
        retentionExcludePinned: z
          .boolean()
          .meta({ description: 'Whether to exclude pinned messages from retention or not.' })
          .exactOptional(),
        retentionFilesOnly: z
          .boolean()
          .meta({ description: 'Whether to retain only files in the room or not.' })
          .exactOptional(),
        retentionIgnoreThreads: z
          .boolean()
          .meta({ description: 'Whether to ignore threads when retaining messages or not.' })
          .exactOptional(),
        retentionOverrideGlobal: z
          .boolean()
          .meta({
            description: 'Whether to override the global retention settings for the room or not.',
          })
          .exactOptional(),
        encrypted: z
          .boolean()
          .meta({ description: 'Whether the room is encrypted or not.' })
          .exactOptional(),
        favorite: z
          .object({})
          .meta({
            description:
              'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
          })
          .exactOptional(),
        sidepanel: z
          .object({
            items: z
              .array(z.string().meta({ examples: ['["discussions", "channels"]'] }))
              .meta({ description: 'The options are `discussions` and `channels`.' })
              .exactOptional(),
          })
          .meta({
            description:
              "List the team's channels or discussions to be displayed in the sidepanel.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ rid: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsNameExists: t.procedure
    .input(z.object({ roomName: z.string() }))
    .output(z.object({ exists: z.boolean().exactOptional(), success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsChangeArchivationState: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room Id.' }),
        action: z
          .string()
          .meta({ description: 'It can either be archive or otherwise unarchived.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsExport: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        type: z
          .string()
          .meta({
            description:
              'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
          }),
        dateFrom: z
          .string()
          .meta({
            description:
              'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
          })
          .exactOptional(),
        dateTo: z
          .string()
          .meta({
            description:
              'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            description:
              'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
          })
          .exactOptional(),
        toUsers: z
          .array(z.string())
          .meta({
            description:
              'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
          })
          .exactOptional(),
        toEmails: z
          .array(z.string())
          .meta({
            description:
              'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
          })
          .exactOptional(),
        messages: z
          .array(z.string())
          .meta({
            description:
              'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'The subject of the email. It is required if `type` is `email`. ' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMuteUser: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
        roomId: z.string().meta({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsUnmuteUser: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user that you want to unmute. Alternatively, use the `username` parameter.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
        roomId: z.string().meta({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsCreateDiscussion: t.procedure
    .input(
      z.object({
        prid: z.string().meta({ description: 'Parent room ID of the discussion.' }),
        t_name: z.string().meta({ description: 'Discussion name.' }),
        users: z
          .array(z.string())
          .meta({
            description:
              'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
          })
          .exactOptional(),
        pmid: z
          .string()
          .meta({ description: 'Parent message ID (if the discussion comes from a message).' })
          .exactOptional(),
        reply: z.string().meta({ description: 'The reply of the discussion.' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        discussion: z
          .object({
            rid: z.string().exactOptional(),
            name: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            topic: z.string().exactOptional(),
            prid: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsImages: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['6630e42b72f069422b1022c1'] }),
        startingFromId: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              store: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              identify: z
                .object({
                  format: z.string().exactOptional(),
                  size: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              complete: z.boolean().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              uploading: z.boolean().exactOptional(),
              url: z.string().exactOptional(),
              typeGroup: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuditRoomsMembers: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        filter: z.string().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              status: z.string().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsMembersOrderedByRole: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        roomName: z
          .string()
          .meta({ examples: ['test-team'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              name: z.string().exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsCreate: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The team name.' }),
        type: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
          }),
        members: z
          .array(z.string())
          .meta({ description: 'The user IDs to add to the team when it is created.' })
          .exactOptional(),
        room: z
          .object({
            id: z
              .string()
              .meta({ description: "The ID of an existing room to use as the team's main room." })
              .exactOptional(),
            readOnly: z.boolean().exactOptional(),
          })
          .exactOptional(),
        sidepanel: z
          .object({
            items: z
              .array(z.string().meta({ examples: ['["discussions", "channels"]'] }))
              .meta({ description: 'The options are `discussions` and `channels`.' })
              .exactOptional(),
          })
          .meta({
            description:
              "List the team's channels or discussions to be displayed in the sidepanel.",
          })
          .exactOptional(),
        owner: z.string().meta({ description: 'Set the owner of the team.' }).exactOptional(),
        abacAttributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        team: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        skippedMembers: z
          .array(z.string())
          .meta({
            description:
              "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListAll: t.procedure
    .input(z.object({ offset: z.int().exactOptional(), count: z.int().exactOptional() }))
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              type: z.int().exactOptional(),
              createdAt: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              roomId: z.string().exactOptional(),
              rooms: z.int().exactOptional(),
              numberOfUsers: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsList: t.procedure
    .input(
      z.object({
        sort: z.any().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              type: z.int().exactOptional(),
              createdAt: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              roomId: z.string().exactOptional(),
              rooms: z.int().exactOptional(),
              numberOfUsers: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsInfo: t.procedure
    .input(z.object({ teamId: z.string().exactOptional(), teamName: z.string().exactOptional() }))
    .output(
      z.object({
        teamInfo: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdate: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ description: 'The team ID.' }),
        data: z
          .object({ name: z.string().exactOptional(), type: z.int().exactOptional() })
          .meta({ description: 'The new team name and type (0 - public, 1 - private).' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsAddMembers: t.procedure
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        members: z
          .array(
            z.object({
              userId: z.string().exactOptional(),
              roles: z
                .array(z.string())
                .meta({
                  description:
                    "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The users (IDs and roles) to add to the team.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdateMember: t.procedure
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        member: z
          .object({
            userId: z.string().meta({ description: 'Enter the user ID.' }).exactOptional(),
            roles: z
              .array(z.any())
              .meta({
                description:
                  "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
              })
              .exactOptional(),
          })
          .meta({ description: 'The users (IDs and roles) to add or update in the team.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsMembers: t.procedure
    .input(
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        username: z.string().exactOptional(),
        status: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  settings: z
                    .object({
                      preferences: z
                        .object({ themeAppearence: z.string().exactOptional() })
                        .exactOptional(),
                      profile: z.object({}).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              createdAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsLeave: t.procedure
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The team room IDs to remove the user from.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsRemoveMember: t.procedure
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        userId: z.string().meta({ description: 'The user ID to remove from the team.' }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The rooms (IDs) from which the user should be removed.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsDelete: t.procedure
    .input(
      z.object({
        teamName: z
          .string()
          .meta({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
          })
          .exactOptional(),
        roomsToRemove: z
          .array(z.string().meta({ examples: ['8dugqGhuRvCBLdZft'] }))
          .meta({ description: 'The room IDs to delete along with the team.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsAutocomplete: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              teamId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsConvertToChannel: t.procedure
    .input(
      z.object({
        teamId: z
          .string()
          .meta({ description: 'The team ID that you want to convert to a channel.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsAddRooms: t.procedure
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The IDs of the rooms to be added to the team.' }),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              teamId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsRemoveRoom: t.procedure
    .input(
      z.object({
        teamName: z
          .string()
          .meta({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            examples: ['team01'],
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            examples: ['d8eiFT9fIwfs'],
          })
          .exactOptional(),
        roomId: z
          .string()
          .meta({
            description: 'The room ID to be removed from the team.',
            examples: ['8dugqGhuRvCBLdZft'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            federated: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                groupable: z.boolean().exactOptional(),
                blocks: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      blockId: z.string().exactOptional(),
                      callId: z.string().exactOptional(),
                      appId: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                rid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdateRoom: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID that you want to update.' }),
        isDefault: z
          .boolean()
          .meta({ description: 'Sets the room as auto-join (true) or not (false).' }),
      }),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            federated: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                groupable: z.boolean().exactOptional(),
                blocks: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      blockId: z.string().exactOptional(),
                      callId: z.string().exactOptional(),
                      appId: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                rid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
              })
              .exactOptional(),
            teamId: z.string().exactOptional(),
            teamDefault: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListRooms: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        teamName: z.string().exactOptional(),
        type: z.string().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              teamId: z.string().exactOptional(),
              teamDefault: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListRoomsOfUser: t.procedure
    .input(
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        userId: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              teamId: z.string().exactOptional(),
              teamDefault: z.boolean().exactOptional(),
              isLastOwner: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListChildren: t.procedure
    .input(
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        filter: z.string().exactOptional(),
        type: z.string().exactOptional(),
        roomId: z
          .string()
          .meta({ examples: ['66c82d78237405fc05fc1eef'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              topic: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              teamId: z.string().exactOptional(),
              teamMain: z.boolean().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsOnline: t.procedure
    .input(z.object({ _id: z.string().meta({ examples: ['5HmCfpoB7jp2uibTC'] }) }))
    .output(
      z.object({
        online: z
          .array(
            z.object({ _id: z.string().exactOptional(), username: z.string().exactOptional() }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsGetIntegrations: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['6731de043b74d3c57d334d0c'] }),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        integrations: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              username: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              avatar: z.string().exactOptional(),
              name: z.string().exactOptional(),
              triggerWords: z.array(z.string()).exactOptional(),
              urls: z.array(z.string()).exactOptional(),
              token: z.string().exactOptional(),
              script: z.string().exactOptional(),
              scriptEnabled: z.boolean().exactOptional(),
              impersonateUser: z.boolean().exactOptional(),
              scriptCompiled: z.string().exactOptional(),
              scriptError: z.string().exactOptional(),
              type: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              channel: z.array(z.string()).exactOptional(),
              _createdAt: z.string().exactOptional(),
              _createdBy: z
                .object({ username: z.string().exactOptional(), _id: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddAll: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
        activeUsersOnly: z
          .boolean()
          .meta({ description: 'Add only active users to the room.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddLeader: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: "The user's ID.", examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddModerator: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: "The user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddOwner: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: "Enter the group's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({ description: "Enter the user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsArchive: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsClose: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsCounters: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        joined: z.boolean().exactOptional(),
        members: z.int().exactOptional(),
        unreads: z.int().exactOptional(),
        unreadsFrom: z.string().exactOptional(),
        msgs: z.int().exactOptional(),
        latest: z.string().exactOptional(),
        userMentions: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsCreate: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the new private group.', examples: ['groupname'] }),
        readOnly: z
          .boolean()
          .meta({
            description:
              'Set if the private channel is read-only or not. The default value is false.',
            examples: [false],
          })
          .exactOptional(),
        members: z
          .array(z.string().meta({ examples: ['rocket.cat'] }))
          .meta({ description: 'The users to add to the private channel when it is created.' })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .meta({
            description:
              'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
            examples: [false],
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
          })
          .exactOptional(),
        abacAttributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          })
          .exactOptional(),
        extraData: z
          .object({
            broadcast: z
              .boolean()
              .meta({
                description: 'Whether the group should be a broadcast group. False by default.',
              })
              .exactOptional(),
            encrypted: z
              .boolean()
              .meta({
                description:
                  'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
              })
              .exactOptional(),
            teamId: z
              .string()
              .meta({
                description:
                  'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
              })
              .exactOptional(),
            xmppFederated: z
              .boolean()
              .meta({
                description:
                  "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usersCount: z.int().exactOptional(),
            abacAttributes: z
              .array(
                z.object({
                  key: z.string().exactOptional(),
                  values: z.array(z.string()).exactOptional(),
                }),
              )
              .meta({
                description:
                  "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
              })
              .exactOptional(),
            xmppFederation: XmppFederationSchema.exactOptional(),
          })
          .exactOptional(),
        skippedMembers: z
          .array(z.string())
          .meta({
            description:
              "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsDelete: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsHistory: t.procedure
    .input(
      z.object({
        roomId: z.string(),
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.boolean().exactOptional(),
        unreads: z.boolean().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              t: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsInfo: t.procedure
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            customFields: z.object({}).exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsInvite: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description: 'The group name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
            examples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
            examples: [['john.doe', 'jane.doe']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            t: z.string().exactOptional(),
            name: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            msgs: z.int().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsKick: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the private room ID from which you want to remove the user.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description: 'Enter the user ID that you want to remove.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsLeave: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The group ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsListAll: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        groups: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              customFields: z.object({ companyId: z.string().exactOptional() }).exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsList: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        groups: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsMembers: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        status: z.array(z.string()).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              status: z.string().exactOptional(),
              name: z.string().exactOptional(),
              utcOffset: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsMessages: t.procedure
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              reactions: z
                .object({
                  ':frowning2:': z
                    .object({ usernames: z.array(z.string()).exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              starred: z.object({ _id: z.string().exactOptional() }).exactOptional(),
              t: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
              attachments: z.array(AttachmentSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsModerators: t.procedure
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        moderators: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsOpen: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveLeader: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: 'The user ID.', examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveModerator: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
            examples: ['oCHkav5Zf6vmpu2W2'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveOwner: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description: 'The ID of the user to be removed as owner ',
            examples: ['oCHkav5Zf6vmpu2W2'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRename: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        name: z
          .string()
          .meta({
            description:
              'The new name of the private group. It can not be the same as another or the existing name.',
            examples: ['newname'],
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetAnnouncement: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        announcement: z
          .string()
          .meta({
            description: 'The announcement to set for the private group.',
            examples: ['Test announcement'],
          }),
      }),
    )
    .output(
      z.object({ announcement: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetCustomFields: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['euzoT67Gx6nXcn66M'],
          }),
        customFields: z
          .object({})
          .meta({ description: 'The custom fields to set for the private group.' }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sidepanel: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
            teamId: z.string().exactOptional(),
            teamMain: z.boolean().exactOptional(),
            rolePrioritiesCreated: z.int().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            e2eKeyId: z.string().exactOptional(),
            retention: z
              .object({
                enabled: z.boolean().exactOptional(),
                overrideGlobal: z.boolean().exactOptional(),
              })
              .exactOptional(),
            announcement: z.string().exactOptional(),
            announcementDetails: z.string().exactOptional(),
            customFields: z.object({ company: z.string().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetDescription: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        description: z
          .string()
          .meta({
            description: 'Enter a description for the private channel.',
            examples: ['Test description'],
          }),
      }),
    )
    .output(
      z.object({ description: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetPurpose: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The private group ID.' }),
        purpose: z.string().meta({ description: 'The group purpose' }),
      }),
    )
    .output(z.object({ purpose: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetReadOnly: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMei5LbX'],
          }),
        readOnly: z
          .boolean()
          .meta({
            description: 'Boolean to represent the group read-only status',
            examples: [true],
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetTopic: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        topic: z
          .string()
          .meta({ description: "Enter the group's topic.", examples: ['QA discussions'] }),
      }),
    )
    .output(z.object({ topic: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetType: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
        type: z.string().meta({ description: 'Enter the group type.' }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsUnarchive: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsFiles: t.procedure
    .input(
      z.object({
        roomName: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              description: z.string().exactOptional(),
              store: z.string().exactOptional(),
              complete: z.boolean().exactOptional(),
              uploading: z.boolean().exactOptional(),
              extension: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              instanceId: z.string().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              url: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetEncrypted: t.procedure
    .input(
      z.object({
        encrypted: z.boolean().meta({ description: 'Whether or not to encrypt the room.' }),
        roomId: z
          .string()
          .meta({
            description:
              'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            teamMain: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            teamId: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsConvertToTeam: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the private channel that you want to convert to a private team.',
            examples: ['JZ8Y2dLfYhsg323Rf'],
          }),
      }),
    )
    .output(
      z.object({
        team: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsRoles: t.procedure
    .input(z.object({ roomId: z.string().meta({ examples: ['67ade8ef57422a89b02e2ce3'] }) }))
    .output(
      z.object({
        roles: z
          .array(
            z.object({
              rid: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
              _id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Directory: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        type: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsOpen: t.procedure
    .input(z.object({ roomId: z.string().meta({ description: 'The ID of the room to open.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsHide: t.procedure
    .input(z.object({ roomId: z.string().exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FindOrCreateInvite: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID that the invite is being created for.' }),
        days: z
          .int()
          .meta({
            description:
              'The number of days that the invite will be valid for. Send `0` for unlimited.',
          }),
        maxUses: z
          .int()
          .meta({
            description: 'The number of times that the invite can be used. Send `0` for unlimited.',
          }),
      }),
    )
    .output(
      z.array(
        z.object({
          _id: z.string().exactOptional(),
          days: z.int().exactOptional(),
          maxUses: z.int().exactOptional(),
          rid: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          createdAt: z.string().exactOptional(),
          expires: z.string().nullable().exactOptional(),
          uses: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsRoles: t.procedure
    .input(z.object({ rid: z.string().meta({ examples: ['658282732dd9f928ad989e98'] }) }))
    .output(
      z.object({
        roles: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsIsMember: t.procedure
    .input(z.object({ roomId: z.string(), userId: z.string() }))
    .output(
      z.object({ isMember: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPagination: t.procedure
    .input(
      z.object({
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        selector: z.string().meta({ examples: ['{"name":"api"}'] }),
      }),
    )
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMediaRid: t.procedure
    .input(z.object({ rid: z.string().meta({ examples: ['674eca3e43725ce31dd9a2e8'] }) }))
    .output(
      z.object({
        file: z
          .object({ _id: z.string().exactOptional(), url: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMediaConfirmRidFileId: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        fileId: z.string().meta({ examples: ['69424442ddfe6ceaf280f93f'] }),
        description: z
          .string()
          .meta({ description: 'Enter a file description.', examples: ['file description'] })
          .exactOptional(),
        fileName: z
          .string()
          .meta({
            description: 'Overrides the file name stored during upload.',
            examples: ['renamed-file.jpg'],
          })
          .exactOptional(),
        fileContent: z
          .object({})
          .meta({ description: 'Overrides the file content stored during upload.' })
          .exactOptional(),
        emoji: z
          .string()
          .meta({
            description:
              'The emoji you enter will be displayed as the avatar when the message is sent.',
            examples: [':one:'],
          })
          .exactOptional(),
        groupable: z
          .boolean()
          .meta({ description: 'Whether or not multiple messages can be grouped.' })
          .exactOptional(),
        msg: z
          .string()
          .meta({
            description: 'Enter a message to be sent with the file.',
            examples: ['hello world'],
          })
          .exactOptional(),
        tmid: z
          .string()
          .meta({
            description: 'If you want to send the file to a thread, enter the thread ID here.',
            examples: ['ZSnsznbWKqppnRny5'],
          })
          .exactOptional(),
        avatar: z
          .string()
          .meta({
            description:
              'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
            examples: ['https://picsum.photos/200'],
          })
          .exactOptional(),
        alias: z
          .string()
          .meta({
            description:
              'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
            examples: ['test user'],
          })
          .exactOptional(),
        customFields: z
          .string()
          .meta({
            description:
              "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            examples: ['{\\"priority\\": \\"low\\"}'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            file: z
              .object({
                _id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                type: z.string().exactOptional(),
                size: z.int().exactOptional(),
                format: z.string().exactOptional(),
              })
              .exactOptional(),
            files: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  type: z.string().exactOptional(),
                  size: z.int().exactOptional(),
                  format: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            attachments: z
              .array(
                z.object({
                  title: z.string().exactOptional(),
                  title_link: z.string().exactOptional(),
                  title_link_download: z.boolean().exactOptional(),
                  image_dimensions: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                  image_preview: z.string().exactOptional(),
                  image_url: z.string().exactOptional(),
                  image_type: z.string().exactOptional(),
                  image_size: z.int().exactOptional(),
                  type: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UploadsDelete: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .meta({
            description:
              "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
            examples: ['699e6b8a8eddae7c5eaed9c3'],
          }),
      }),
    )
    .output(
      z.object({
        deletedFiles: z.array(z.string()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ListInvites: t.procedure
    .output(
      z.array(
        z.object({
          _id: z.string().exactOptional(),
          days: z.int().exactOptional(),
          maxUses: z.int().exactOptional(),
          rid: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          createdAt: z.string().exactOptional(),
          expires: z.string().nullable().exactOptional(),
          uses: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RemoveInviteId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UseInviteToken: t.procedure
    .input(z.object({ token: z.string().meta({ description: 'The invite token to use.' }) }))
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            topic: z.string().exactOptional(),
          })
          .meta({ description: 'The room information.' })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsRidAttributes: t.procedure
    .input(
      z.object({
        attributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
            examples: [{ department: ['navControl'] }],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacRoomsRidAttributes: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbacRoomsRidAttributesKey: t.procedure
    .input(z.object({ values: z.array(z.string()).exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsRidAttributesKey: t.procedure
    .input(z.object({ values: z.array(z.string()).exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacRoomsRidAttributesKey: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributes: t.procedure
    .input(
      z.object({
        offset: z.number().exactOptional(),
        count: z.number().exactOptional(),
        key: z.string().exactOptional(),
        values: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        attributes: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              key: z.string().exactOptional(),
              values: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacAttributes: t.procedure
    .input(
      z.object({ key: z.string().exactOptional(), values: z.array(z.string()).exactOptional() }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacUsersSync: t.procedure
    .input(
      z.object({
        usernames: z.array(z.string()).exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        emails: z.array(z.string()).exactOptional(),
        ldapIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesId: t.procedure
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        key: z.string().exactOptional(),
        values: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbacAttributesId: t.procedure
    .input(
      z.object({
        key: z.string().meta({ examples: ['my_department'] }),
        values: z.array(z.string()).meta({ examples: [['eng', 'sales']] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacAttributesId: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesKeyIsInUse: t.procedure
    .output(z.object({ success: z.boolean().exactOptional(), inUse: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesListKeys: t.procedure
    .output(
      z.object({
        data: z
          .array(z.object({ key: z.string().exactOptional(), label: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesListAssignable: t.procedure
    .input(z.object({ rid: z.string().exactOptional() }))
    .output(
      z.object({
        attributes: z
          .array(
            z.object({
              key: z.string().exactOptional(),
              values: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        requiredKeys: z.array(z.string()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacRooms: t.procedure
    .input(
      z.object({
        offset: z.number().exactOptional(),
        count: z.number().exactOptional(),
        filter: z.string().exactOptional(),
        filterType: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              abacAttributes: z
                .array(
                  z.object({
                    key: z.string().exactOptional(),
                    values: z.array(z.string()).exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsEvaluateMembership: t.procedure
    .input(
      z.object({
        members: z
          .array(z.string())
          .meta({
            description:
              'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
            examples: [['jane.doe', 'john.roe']],
          })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .default(false)
          .meta({
            description:
              'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
            examples: [false],
          })
          .exactOptional(),
        rid: z
          .string()
          .meta({
            description:
              'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
            examples: ['64f0a1c2b3d4e5f6a7b8c9d0'],
          })
          .exactOptional(),
        attributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
            examples: [{ clearance: ['secret'] }],
          }),
        filter: z
          .string()
          .meta({
            description:
              'Existing room form only. Text to search members by. Matches the username or the name.',
            examples: ['jane'],
          })
          .exactOptional(),
        group: z
          .enum(['loses', 'retains'])
          .meta({
            description:
              'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
            examples: ['loses'],
          })
          .exactOptional(),
        after: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .meta({
            description:
              'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
            examples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        compliant: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'New room form. Users who would be added.' })
          .exactOptional(),
        nonCompliant: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'New room form. Users who would be skipped.' })
          .exactOptional(),
        inconclusive: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'New room form. Users whose access could not be decided.' })
          .exactOptional(),
        creator: z
          .enum(['compliant', 'nonCompliant', 'inconclusive'])
          .meta({ description: "New room form. The caller's verdict." })
          .exactOptional(),
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              verdict: z.enum(['compliant', 'nonCompliant', 'inconclusive']).exactOptional(),
              roles: z
                .array(z.string())
                .meta({
                  description:
                    "The member's room roles, for example `owner`. Omitted for members without a room role.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Existing room form. The evaluated members on this page.' })
          .exactOptional(),
        count: z
          .int()
          .meta({ description: 'Existing room form. Number of members returned on this page.' })
          .exactOptional(),
        checked: z
          .int()
          .meta({
            description: 'Existing room form. Number of members checked to build this page.',
          })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: 'Existing room form. Total number of room members, when known.' })
          .exactOptional(),
        next: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .meta({
            description:
              'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
          })
          .exactOptional(),
        editor: z
          .enum(['compliant', 'nonCompliant', 'inconclusive'])
          .meta({
            description:
              "Existing room form, first page only. The caller's verdict when the caller is a room member.",
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAudit: t.procedure
    .input(
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        offset: z.number().exactOptional(),
        count: z.number().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        events: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              t: z
                .string()
                .meta({
                  description:
                    'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
                })
                .exactOptional(),
              actor: z
                .object({
                  type: z.string().exactOptional(),
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  ip: z.string().exactOptional(),
                  useragent: z.string().exactOptional(),
                })
                .exactOptional(),
              data: z
                .array(
                  z.object({ key: z.string().exactOptional(), value: z.any().exactOptional() }),
                )
                .meta({
                  description:
                    'Event details as a list of key and value pairs. The keys depend on the event type.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacPdpHealth: t.procedure
    .output(
      z.object({
        available: z
          .literal(true)
          .meta({ description: 'Indicates whether the PDP is available.' })
          .exactOptional(),
        message: z.string().meta({ description: 'Health check message.' }).exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Indicates if the request was successful.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsGet: t.procedure
    .input(
      z.object({
        updatedSince: z
          .string()
          .meta({ examples: ['2017-11-25T15:08:17.248Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        update: z.array(SubscriptionSchema).exactOptional(),
        remove: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsGetOne: t.procedure
    .input(z.object({ roomId: z.string().meta({ examples: ['ByehQjC44FwMeiLbX'] }) }))
    .output(
      z.object({
        subscription: SubscriptionSchema.exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsRead: t.procedure
    .input(
      z.union([
        z.object({
          roomId: z
            .string()
            .meta({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
          readThreads: z.boolean().exactOptional(),
        }),
        z.object({
          rid: z
            .string()
            .meta({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
          readThreads: z.boolean().exactOptional(),
        }),
      ]),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsUnread: t.procedure
    .input(
      z.union([
        z.object({ roomId: z.string().meta({ description: 'The room ID.' }) }),
        z.object({
          firstUnreadMessage: z
            .looseObject({
              _id: z.string().meta({ description: 'The message ID.' }).exactOptional(),
            })
            .refine((val) => [' _id'].every((key) => key in val)),
        }),
      ]),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
