import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttachmentSchema, SubscriptionSchema, XmppFederationSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1ChannelsCreate: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the channel.')),
        members: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('An array of the users to be added to the channel when it is created.'),
          ),
        ),
        readOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set if the channel is read only or not. It is `false` by default.'),
          ),
        ),
        excludeSelf: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
            ),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
            ),
          ),
        ),
        extraData: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                broadcast: v.pipe(
                  v.boolean(),
                  v.description('Whether the channel should be a broadcast room.'),
                ),
                encrypted: v.pipe(
                  v.boolean(),
                  v.description('Whether the channel should be encrypted.'),
                ),
                teamId: v.pipe(
                  v.string(),
                  v.description(
                    'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
                  ),
                ),
                topic: v.pipe(v.string(), v.description('The topic of the channel.')),
                federated: v.pipe(
                  v.boolean(),
                  v.description('Whether the channel should be federated (Matrix federation).'),
                ),
              }),
            ),
            v.description(
              "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              _updatedAt: v.string(),
              customFields: v.object({}),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddAll: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        activeUsersOnly: v.optional(
          v.pipe(v.boolean(), v.description('Add only active users. It is `false` by default.')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.object({}),
              topic: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              lm: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddLeader: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        userId: v.pipe(v.string(), v.description('The ID of the user to be made leader.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddModerator: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        userId: v.pipe(
          v.string(),
          v.description('The user ID that you want to set as the moderator.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddOwner: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        userId: v.pipe(
          v.string(),
          v.description('The user ID that you want to set as the channel owner.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsAnonymousread: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                t: v.string(),
                msg: v.string(),
                groupable: v.boolean(),
                blocks: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      blockId: v.string(),
                      callId: v.string(),
                      appId: v.string(),
                    }),
                  ),
                ),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                rid: v.string(),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
                attachments: v.array(AttachmentSchema),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsArchive: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID that you want to archive.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsClose: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The channel ID that you want to close from your list.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsCounters: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          userId: v.pipe(v.string(), v.metadata({ examples: ['RtycPC29hqLJfT9xj'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          joined: v.boolean(),
          members: v.pipe(v.number(), v.integer()),
          unreads: v.pipe(v.number(), v.integer()),
          unreadsFrom: v.string(),
          msgs: v.pipe(v.number(), v.integer()),
          latest: v.string(),
          userMentions: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsDelete: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              'Enter the room ID. This parameter is required if no `roomName` is provided.',
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description(
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            ),
            v.metadata({ examples: ['general'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsFiles: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          typeGroup: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          files: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                size: v.pipe(v.number(), v.integer()),
                type: v.string(),
                rid: v.string(),
                userId: v.string(),
                store: v.string(),
                _updatedAt: v.string(),
                identify: v.partial(
                  v.object({
                    format: v.string(),
                    size: v.partial(
                      v.object({
                        width: v.pipe(v.number(), v.integer()),
                        height: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
                complete: v.boolean(),
                etag: v.string(),
                path: v.string(),
                progress: v.pipe(v.number(), v.integer()),
                token: v.string(),
                uploadedAt: v.string(),
                uploading: v.boolean(),
                url: v.string(),
                typeGroup: v.string(),
                user: v.partial(
                  v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsHistory: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          latest: v.string(),
          oldest: v.string(),
          inclusive: v.boolean(),
          showThreadMessages: v.boolean(),
          unreads: v.boolean(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          files: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                size: v.pipe(v.number(), v.integer()),
                type: v.string(),
                rid: v.string(),
                userId: v.string(),
                store: v.string(),
                _updatedAt: v.string(),
                identify: v.partial(
                  v.object({
                    format: v.string(),
                    size: v.partial(
                      v.object({
                        width: v.pipe(v.number(), v.integer()),
                        height: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
                complete: v.boolean(),
                etag: v.string(),
                path: v.string(),
                progress: v.pipe(v.number(), v.integer()),
                token: v.string(),
                uploadedAt: v.string(),
                uploading: v.boolean(),
                url: v.string(),
                typeGroup: v.string(),
                user: v.partial(
                  v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsInfo: t.procedure
    .input(v.partial(v.object({ roomId: v.string(), roomName: v.string() })))
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.object({}),
              topic: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              lm: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsInvite: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The channel's ID. This parameter is required if no `roomName` is provided.",
            ),
            v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description(
              "The channel's name. This parameter is required if no `roomId` is provided.",
            ),
            v.metadata({ examples: ['general'] }),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          userIds: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            ),
            v.metadata({ examples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']] }),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
            ),
            v.metadata({ examples: ['john.doe'] }),
          ),
          user: v.pipe(
            v.string(),
            v.description(
              'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
            ),
            v.metadata({ examples: ['john.doe'] }),
          ),
          usernames: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
            ),
            v.metadata({ examples: [['john.doe', 'jane.doe']] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.object({}),
              description: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              federated: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lm: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  t: v.string(),
                  msg: v.string(),
                  groupable: v.boolean(),
                  blocks: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        blockId: v.string(),
                        callId: v.string(),
                        appId: v.string(),
                      }),
                    ),
                  ),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  rid: v.string(),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                }),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsJoin: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        joinCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.object({}),
              topic: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              lm: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsKick: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description('The id of the user to be removed.')),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.object({}),
              topic: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              lm: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsLeave: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The channel ID that you want to leave.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              usernames: v.array(v.string()),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsListJoined: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          channels: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                customFields: v.object({}),
                description: v.string(),
                broadcast: v.boolean(),
                encrypted: v.boolean(),
                federated: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                default: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
                lm: v.string(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    t: v.string(),
                    msg: v.string(),
                    groupable: v.boolean(),
                    blocks: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          blockId: v.string(),
                          callId: v.string(),
                          appId: v.string(),
                        }),
                      ),
                    ),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    rid: v.string(),
                    _updatedAt: v.string(),
                    urls: v.array(v.object({})),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(v.object({ type: v.string(), value: v.string() })),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                topic: v.string(),
                muted: v.array(v.object({})),
                unmuted: v.array(v.string()),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsList: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          channels: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                customFields: v.object({}),
                topic: v.string(),
                broadcast: v.boolean(),
                encrypted: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                default: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _updatedAt: v.string(),
                    urls: v.array(v.object({})),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(v.object({ type: v.string(), value: v.string() })),
                          ),
                        }),
                      ),
                    ),
                    groupable: v.boolean(),
                    blocks: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          text: v.partial(v.object({ type: v.string(), text: v.string() })),
                          blockId: v.string(),
                          appId: v.string(),
                          elements: v.array(
                            v.partial(
                              v.object({ type: v.string(), text: v.string(), emoji: v.boolean() }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    editedAt: v.string(),
                    editedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                  }),
                ),
                lm: v.string(),
                description: v.string(),
                federated: v.boolean(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsMembers: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          status: v.pipe(v.array(v.string()), v.metadata({ examples: ["['online', 'away']"] })),
          filter: v.pipe(v.string(), v.metadata({ examples: ['my-nickname'] })),
          sort: v.any(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                status: v.string(),
                _updatedAt: v.string(),
                name: v.string(),
                nickname: v.string(),
                avatarETag: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsMessages: t.procedure
    .input(
      v.object({
        roomId: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.any()),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        mentionIds: v.optional(v.string()),
        starredIds: v.optional(v.string()),
        pinned: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
                replies: v.array(v.string()),
                tcount: v.pipe(v.number(), v.integer()),
                tlm: v.string(),
                attachments: v.array(AttachmentSchema),
                editedAt: v.string(),
                editedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                reactions: v.object({}),
                t: v.string(),
                _hidden: v.boolean(),
                parent: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsModerators: t.procedure
    .input(v.partial(v.object({ roomId: v.string(), roomName: v.string() })))
    .output(
      v.partial(
        v.object({
          moderators: v.array(
            v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsOnline: t.procedure
    .input(v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['5HmCfpoB7jp2uibTC'] })) }))
    .output(
      v.partial(
        v.object({
          online: v.array(v.partial(v.object({ _id: v.string(), username: v.string() }))),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsOpen: t.procedure
    .input(v.object({ roomId: v.pipe(v.string(), v.description("The channel's ID.")) }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveLeader: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description("The user's id")),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveModerator: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description("The user's id")),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveOwner: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description("The user's id")),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRename: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        name: v.pipe(
          v.string(),
          v.description('The new name of the channel. It can not be the same as the current name.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              usernames: v.array(v.string()),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsRoles: t.procedure
    .input(v.partial(v.object({ roomId: v.string(), roomName: v.string() })))
    .output(
      v.partial(
        v.object({
          roles: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                roles: v.array(v.string()),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetAnnouncement: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        announcement: v.pipe(v.string(), v.description('The announcement to set for the channel.')),
      }),
    )
    .output(v.partial(v.object({ announcement: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetCustomFields: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
            ),
          ),
          customFields: v.pipe(
            v.partial(v.object({ organization: v.string() })),
            v.description('The custom fields to set for the channel.'),
          ),
        }),
        v.check((input) => ['organization'].every((key) => key in input)),
      ),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.partial(v.object({ organization: v.string() })),
              topic: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              lm: v.string(),
              announcement: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetDefault: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        default: v.pipe(
          v.boolean(),
          v.description('Boolean of whether the room is default or not.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              usernames: v.array(v.string()),
              joinCodeRequired: v.boolean(),
              muted: v.array(v.object({})),
              default: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetDescription: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        description: v.pipe(v.string(), v.description('The description to set for the channel.')),
      }),
    )
    .output(v.partial(v.object({ description: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetJoinCode: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        joinCode: v.pipe(
          v.string(),
          v.description('The join code that will be required for any user to join this channel.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.partial(v.object({ organization: v.string() })),
              topic: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              lm: v.string(),
              announcement: v.string(),
              description: v.string(),
              joinCodeRequired: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetPurpose: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        purpose: v.pipe(v.string(), v.description('The description to set for the channel.')),
      }),
    )
    .output(v.partial(v.object({ purpose: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetReadOnly: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        readOnly: v.pipe(
          v.boolean(),
          v.description('Boolean of whether the room is read-only or not.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              usernames: v.array(v.string()),
              joinCodeRequired: v.boolean(),
              muted: v.array(v.object({})),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetTopic: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        topic: v.pipe(v.string(), v.description("The channel's topic")),
      }),
    )
    .output(v.partial(v.object({ topic: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetType: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              usernames: v.array(v.string()),
              joinCodeRequired: v.boolean(),
              muted: v.array(v.object({})),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsUnarchive: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The channel ID that you want to unarchive.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsGetAllUserMentionsByChannel: t.procedure
    .input(
      v.object({
        roomId: v.string(),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          mentions: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(
                  v.partial(
                    v.object({
                      _id: v.string(),
                      username: v.string(),
                      name: v.string(),
                      type: v.string(),
                    }),
                  ),
                ),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(
                        v.partial(
                          v.object({
                            type: v.string(),
                            value: v.partial(v.object({ type: v.string(), value: v.string() })),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsGetIntegrations: t.procedure
    .input(
      v.object({
        roomId: v.string(),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.any()),
        count: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          integrations: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                enabled: v.boolean(),
                username: v.string(),
                alias: v.string(),
                avatar: v.string(),
                name: v.string(),
                triggerWords: v.array(v.string()),
                urls: v.array(v.string()),
                token: v.string(),
                script: v.string(),
                scriptEnabled: v.boolean(),
                impersonateUser: v.boolean(),
                scriptCompiled: v.string(),
                scriptError: v.string(),
                type: v.string(),
                userId: v.string(),
                channel: v.array(v.object({})),
                _createdAt: v.string(),
                _createdBy: v.partial(v.object({ username: v.string(), _id: v.string() })),
                _updatedAt: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsConvertToTeam: t.procedure
    .input(v.union([v.any(), v.any()]))
    .output(
      v.partial(
        v.object({
          team: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              type: v.pipe(v.number(), v.integer()),
              createdAt: v.string(),
              createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _updatedAt: v.string(),
              roomId: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveNotification: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        notifications: v.pipe(
          v.partial(
            v.object({
              desktopNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              disableNotifications: v.pipe(
                v.string(),
                v.description(
                  "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
                ),
              ),
              emailNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              audioNotificationValue: v.pipe(
                v.string(),
                v.description('The value for audio notification sound.'),
              ),
              desktopNotificationDuration: v.pipe(
                v.string(),
                v.description('The value for desktop notification duration.'),
              ),
              audioNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              unreadAlert: v.pipe(
                v.string(),
                v.description(
                  'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              hideUnreadStatus: v.pipe(
                v.string(),
                v.description(
                  'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
                ),
              ),
              mobilePushNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
            }),
          ),
          v.description('The object that contains the following parameters.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveDraft: t.procedure
    .input(
      v.strictObject({
        rid: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The room ID.')),
        draft: v.pipe(
          v.string(),
          v.description('The draft text. Send an empty string to clear the draft.'),
        ),
        tmid: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^.$]+$/), v.minCodePoints(1)),
            v.description(
              "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAdminRooms: t.procedure
    .input(
      v.partial(
        v.object({
          types: v.array(v.string()),
          filter: v.string(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          rooms: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                description: v.string(),
                broadcast: v.boolean(),
                federated: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                ro: v.boolean(),
                default: v.boolean(),
                topic: v.string(),
                announcement: v.string(),
                customFields: v.pipe(
                  v.object({}),
                  v.description('The custom fields set on the room.'),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsCleanHistory: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID.')),
        latest: v.pipe(v.string(), v.description('The end of time range of messages.')),
        oldest: v.pipe(v.string(), v.description('The start of the time range of messages.')),
        inclusive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
            ),
          ),
        ),
        excludePinned: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether pinned messages should be deleted. By default, the value is false.',
            ),
          ),
        ),
        filesOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to only delete files and keep messages intact. By default, the value is false.',
            ),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The amount of messages to prune. By default, the value is 0 (all).'),
          ),
        ),
        ignoreDiscussion: v.pipe(
          v.optional(v.boolean(), false),
          v.description("If true, discussions aren't pruned. By default, the value is false."),
        ),
        ignoreDiscussionOrigin: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
          ),
        ),
        ignoreThreads: v.pipe(
          v.optional(v.boolean(), false),
          v.description("If true, threads aren't pruned. By default, the value is false."),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsHistory: t.procedure
    .input(
      v.object({
        roomId: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 20),
        previous: v.optional(v.string()),
        next: v.optional(v.string()),
        aroundId: v.optional(v.string()),
        lastSeen: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        showThreadMessages: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.pipe(
            v.array(
              v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                }),
              ),
            ),
            v.description('The messages, ordered newest first.'),
          ),
          cursor: v.partial(
            v.object({
              next: v.pipe(
                v.nullable(v.string()),
                v.description('The cursor for newer messages, or `null` if there are none.'),
              ),
              previous: v.pipe(
                v.nullable(v.string()),
                v.description('The cursor for older messages, or `null` if there are none.'),
              ),
            }),
          ),
          firstUnread: v.pipe(
            v.object({}),
            v.description(
              'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
            ),
          ),
          unreadNotLoaded: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsInfo: t.procedure
    .input(v.partial(v.object({ roomId: v.string(), roomName: v.string() })))
    .output(
      v.partial(
        v.object({
          room: v.partial(
            v.object({
              _id: v.string(),
              ts: v.string(),
              t: v.string(),
              name: v.string(),
              usernames: v.array(v.partial(v.object({}))),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              _updatedAt: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              default: v.boolean(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  t: v.string(),
                  rid: v.string(),
                  ts: v.string(),
                  msg: v.string(),
                  alias: v.nullable(v.string()),
                  attachments: v.array(v.object({})),
                  file: v.partial(
                    v.object({ _id: v.string(), name: v.string(), type: v.string() }),
                  ),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  groupable: v.boolean(),
                  drid: v.string(),
                  _updatedAt: v.string(),
                }),
              ),
              lm: v.string(),
            }),
          ),
          classificationBanner: v.pipe(
            v.partial(
              v.object({
                style: v.literal('classic'),
                uppercase: v.boolean(),
                monospace: v.boolean(),
                text: v.pipe(v.string(), v.description('The banner text shown in the room.')),
                segments: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        attrId: v.pipe(
                          v.string(),
                          v.description(
                            'The `id` of the attribute entry in the banner configuration.',
                          ),
                        ),
                        text: v.string(),
                      }),
                    ),
                  ),
                  v.description(
                    'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
                  ),
                ),
                backgroundColor: v.pipe(
                  v.string(),
                  v.description('The banner background color, in `#RRGGBB` format.'),
                ),
                color: v.pipe(
                  v.string(),
                  v.description('The banner text color, in `#RRGGBB` format.'),
                ),
              }),
            ),
            v.description(
              'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
            ),
          ),
          abacRequiredAttributes: v.pipe(
            v.array(v.string()),
            v.description(
              'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsGetDiscussions: t.procedure
    .input(
      v.partial(
        v.object({
          roomName: v.string(),
          roomId: v.string(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          discussions: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                _updatedAt: v.string(),
                topic: v.string(),
                prid: v.string(),
                encrypted: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                default: v.boolean(),
                sysMes: v.boolean(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _updatedAt: v.string(),
                    urls: v.array(v.object({})),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(v.object({ type: v.string(), value: v.string() })),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                lm: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsGet: t.procedure
    .input(v.partial(v.object({ updatedSince: v.string() })))
    .output(
      v.partial(
        v.object({
          update: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                ts: v.string(),
                t: v.string(),
                name: v.string(),
                usernames: v.array(v.string()),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                _updatedAt: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                default: v.boolean(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    t: v.string(),
                    rid: v.string(),
                    ts: v.string(),
                    msg: v.string(),
                    alias: v.nullable(v.string()),
                    attachments: v.array(AttachmentSchema),
                    file: v.partial(
                      v.object({ _id: v.string(), name: v.string(), type: v.string() }),
                    ),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    groupable: v.boolean(),
                    drid: v.string(),
                    _updatedAt: v.string(),
                    urls: v.array(
                      v.partial(v.object({ url: v.string(), meta: v.partial(v.object({})) })),
                    ),
                    mentions: v.array(v.partial(v.object({}))),
                    channels: v.array(v.partial(v.object({}))),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(v.object({ type: v.string(), value: v.string() })),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                lm: v.string(),
                uids: v.array(v.string()),
                ro: v.boolean(),
                sysMes: v.boolean(),
              }),
            ),
          ),
          remove: v.array(v.partial(v.object({}))),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsJoin: t.procedure
    .input(
      v.union([
        v.strictObject({
          roomId: v.pipe(
            v.string(),
            v.description('The ID of the room to join. Provide either `roomId` or `roomName`.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          joinCode: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              ),
              v.metadata({ examples: ['1234'] }),
            ),
          ),
        }),
        v.strictObject({
          roomName: v.pipe(
            v.string(),
            v.description('The name of the room to join. Provide either `roomId` or `roomName`.'),
            v.metadata({ examples: ['general'] }),
          ),
          joinCode: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              ),
              v.metadata({ examples: ['1234'] }),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          room: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              fname: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsLeave: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The room ID that you want to leave.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsDelete: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room ID that you want to delete.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsFavorite: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
          ),
        ),
        favorite: v.pipe(
          v.boolean(),
          v.description('A boolean to mark the room as favourite or not.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteAvailableForTeams: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.partial(
        v.object({
          items: v.array(
            v.partial(
              v.object({ _id: v.string(), fname: v.string(), name: v.string(), t: v.string() }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteChannelAndPrivate: t.procedure
    .input(v.object({ selector: v.pipe(v.string(), v.metadata({ examples: ['{"name":"ran"}'] })) }))
    .output(
      v.partial(
        v.object({
          items: v.array(
            v.partial(
              v.object({ _id: v.string(), fname: v.string(), name: v.string(), t: v.string() }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteAdminRooms: t.procedure
    .input(v.object({ selector: v.pipe(v.string(), v.metadata({ examples: ['{"name":"ran"}'] })) }))
    .output(
      v.partial(
        v.object({
          items: v.array(
            v.partial(
              v.object({ _id: v.string(), fname: v.string(), name: v.string(), t: v.string() }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAdminRoomsGetRoom: t.procedure
    .input(v.object({ rid: v.string() }))
    .output(
      v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          fname: v.string(),
          t: v.string(),
          msgs: v.pipe(v.number(), v.integer()),
          usersCount: v.pipe(v.number(), v.integer()),
          u: v.partial(v.object({ _id: v.string(), username: v.string() })),
          ro: v.boolean(),
          default: v.boolean(),
          customFields: v.pipe(v.object({}), v.description('The custom fields set on the room.')),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveRoomSettings: t.procedure
    .input(
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID.')),
        roomName: v.optional(v.pipe(v.string(), v.description('The name of the room.'))),
        roomDescription: v.optional(
          v.pipe(v.string(), v.description('The description of the room.')),
        ),
        roomAvatar: v.optional(v.pipe(v.string(), v.description('The base64 image.'))),
        featured: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is featured or not.')),
        ),
        roomTopic: v.optional(v.pipe(v.string(), v.description('The topic of the room.'))),
        roomAnnouncement: v.optional(
          v.pipe(v.string(), v.description('The announcement of the room.')),
        ),
        roomCustomFields: v.optional(
          v.pipe(v.object({}), v.description('An object of the custom fields of the room.')),
        ),
        roomType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
            ),
          ),
        ),
        readOnly: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is read-only or not.')),
        ),
        reactWhenReadOnly: v.optional(
          v.pipe(v.boolean(), v.description('Whether users can react when the room is read-only.')),
        ),
        systemMessages: v.optional(
          v.pipe(v.array(v.string()), v.description('The system messages that the room supports.')),
        ),
        default: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is the default room or not.')),
        ),
        joinCode: v.optional(v.pipe(v.string(), v.description('The join code of the room.'))),
        streamingOptions: v.optional(
          v.pipe(v.object({}), v.description('The streaming options of the room.')),
        ),
        retentionEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Whether retention is enabled for the room or not.')),
        ),
        retentionMaxAge: v.optional(
          v.pipe(
            v.string(),
            v.description('The maximum age (in days) of messages to be retained in the room.'),
          ),
        ),
        retentionExcludePinned: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to exclude pinned messages from retention or not.'),
          ),
        ),
        retentionFilesOnly: v.optional(
          v.pipe(v.boolean(), v.description('Whether to retain only files in the room or not.')),
        ),
        retentionIgnoreThreads: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to ignore threads when retaining messages or not.'),
          ),
        ),
        retentionOverrideGlobal: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to override the global retention settings for the room or not.'),
          ),
        ),
        encrypted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is encrypted or not.')),
        ),
        favorite: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
            ),
          ),
        ),
        sidepanel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                items: v.pipe(
                  v.array(
                    v.pipe(v.string(), v.metadata({ examples: ['["discussions", "channels"]'] })),
                  ),
                  v.description('The options are `discussions` and `channels`.'),
                ),
              }),
            ),
            v.description(
              "List the team's channels or discussions to be displayed in the sidepanel.",
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ rid: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsNameExists: t.procedure
    .input(v.object({ roomName: v.string() }))
    .output(v.partial(v.object({ exists: v.boolean(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsChangeArchivationState: t.procedure
    .input(
      v.object({
        rid: v.pipe(v.string(), v.description('The room Id.')),
        action: v.pipe(
          v.string(),
          v.description('It can either be archive or otherwise unarchived.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsExport: t.procedure
    .input(
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID.')),
        type: v.pipe(
          v.string(),
          v.description(
            'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
          ),
        ),
        dateFrom: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
            ),
          ),
        ),
        dateTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
            ),
          ),
        ),
        toUsers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
            ),
          ),
        ),
        toEmails: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description('The subject of the email. It is required if `type` is `email`. '),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMuteUser: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
          ),
          v.metadata({ examples: ['CkCPNfjfhiwWLqC'] }),
        ),
        roomId: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['JZ8Y2dLfYhsg323Rf'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsUnmuteUser: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            'The user that you want to unmute. Alternatively, use the `username` parameter.',
          ),
          v.metadata({ examples: ['CkCPNfjfhiwWLqC'] }),
        ),
        roomId: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['JZ8Y2dLfYhsg323Rf'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsCreateDiscussion: t.procedure
    .input(
      v.object({
        prid: v.pipe(v.string(), v.description('Parent room ID of the discussion.')),
        t_name: v.pipe(v.string(), v.description('Discussion name.')),
        users: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
            ),
          ),
        ),
        pmid: v.optional(
          v.pipe(
            v.string(),
            v.description('Parent message ID (if the discussion comes from a message).'),
          ),
        ),
        reply: v.optional(v.pipe(v.string(), v.description('The reply of the discussion.'))),
      }),
    )
    .output(
      v.partial(
        v.object({
          discussion: v.partial(
            v.object({
              rid: v.string(),
              name: v.string(),
              fname: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              topic: v.string(),
              prid: v.string(),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              default: v.boolean(),
              _updatedAt: v.string(),
              _id: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsImages: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['6630e42b72f069422b1022c1'] })),
        startingFromId: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          files: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                size: v.pipe(v.number(), v.integer()),
                type: v.string(),
                rid: v.string(),
                userId: v.string(),
                store: v.string(),
                _updatedAt: v.string(),
                identify: v.partial(
                  v.object({
                    format: v.string(),
                    size: v.partial(
                      v.object({
                        width: v.pipe(v.number(), v.integer()),
                        height: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
                complete: v.boolean(),
                etag: v.string(),
                path: v.string(),
                progress: v.pipe(v.number(), v.integer()),
                token: v.string(),
                uploadedAt: v.string(),
                uploading: v.boolean(),
                url: v.string(),
                typeGroup: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuditRoomsMembers: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['66cd971f6fcbb8e8b3cf8e69'] })),
        filter: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                status: v.string(),
                name: v.string(),
                username: v.string(),
                _updatedAt: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsMembersOrderedByRole: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['66cd971f6fcbb8e8b3cf8e69'] })),
        roomName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test-team'] }))),
        filter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
        status: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                status: v.string(),
                _updatedAt: v.string(),
                name: v.string(),
                roles: v.array(v.string()),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsCreate: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The team name.')),
        type: v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The user IDs to add to the team when it is created.'),
          ),
        ),
        room: v.optional(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description("The ID of an existing room to use as the team's main room."),
              ),
              readOnly: v.boolean(),
            }),
          ),
        ),
        sidepanel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                items: v.pipe(
                  v.array(
                    v.pipe(v.string(), v.metadata({ examples: ['["discussions", "channels"]'] })),
                  ),
                  v.description('The options are `discussions` and `channels`.'),
                ),
              }),
            ),
            v.description(
              "List the team's channels or discussions to be displayed in the sidepanel.",
            ),
          ),
        ),
        owner: v.optional(v.pipe(v.string(), v.description('Set the owner of the team.'))),
        abacAttributes: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            ),
            v.metadata({ examples: [{ clearance: ['secret'] }] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          team: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              type: v.pipe(v.number(), v.integer()),
              createdAt: v.string(),
              createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _updatedAt: v.string(),
              roomId: v.string(),
            }),
          ),
          skippedMembers: v.pipe(
            v.array(v.string()),
            v.description(
              "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListAll: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          teams: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                type: v.pipe(v.number(), v.integer()),
                createdAt: v.string(),
                createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                _updatedAt: v.string(),
                roomId: v.string(),
                rooms: v.pipe(v.number(), v.integer()),
                numberOfUsers: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsList: t.procedure
    .input(
      v.partial(
        v.object({
          sort: v.any(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          teams: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                type: v.pipe(v.number(), v.integer()),
                createdAt: v.string(),
                createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                _updatedAt: v.string(),
                roomId: v.string(),
                rooms: v.pipe(v.number(), v.integer()),
                numberOfUsers: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsInfo: t.procedure
    .input(v.partial(v.object({ teamId: v.string(), teamName: v.string() })))
    .output(
      v.partial(
        v.object({
          teamInfo: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              type: v.pipe(v.number(), v.integer()),
              createdAt: v.string(),
              createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _updatedAt: v.string(),
              roomId: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdate: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.description('The team ID.')),
        data: v.pipe(
          v.partial(v.object({ name: v.string(), type: v.pipe(v.number(), v.integer()) })),
          v.description('The new team name and type (0 - public, 1 - private).'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsAddMembers: t.procedure
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        members: v.pipe(
          v.array(
            v.partial(
              v.object({
                userId: v.string(),
                roles: v.pipe(
                  v.array(v.string()),
                  v.description(
                    "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
                  ),
                ),
              }),
            ),
          ),
          v.description('The users (IDs and roles) to add to the team.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdateMember: t.procedure
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        member: v.pipe(
          v.partial(
            v.object({
              userId: v.pipe(v.string(), v.description('Enter the user ID.')),
              roles: v.pipe(
                v.array(v.any()),
                v.description(
                  "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
                ),
              ),
            }),
          ),
          v.description('The users (IDs and roles) to add or update in the team.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsMembers: t.procedure
    .input(
      v.partial(
        v.object({
          teamName: v.string(),
          teamId: v.string(),
          name: v.string(),
          username: v.string(),
          status: v.array(v.string()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.partial(
              v.object({
                user: v.partial(
                  v.object({
                    _id: v.string(),
                    username: v.string(),
                    name: v.string(),
                    status: v.string(),
                    settings: v.partial(
                      v.object({
                        preferences: v.partial(v.object({ themeAppearence: v.string() })),
                        profile: v.object({}),
                      }),
                    ),
                  }),
                ),
                roles: v.array(v.string()),
                createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                createdAt: v.string(),
              }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsLeave: t.procedure
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        rooms: v.pipe(
          v.array(v.string()),
          v.description('The team room IDs to remove the user from.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsRemoveMember: t.procedure
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        userId: v.pipe(v.string(), v.description('The user ID to remove from the team.')),
        rooms: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The rooms (IDs) from which the user should be removed.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsDelete: t.procedure
    .input(
      v.partial(
        v.object({
          teamName: v.pipe(
            v.string(),
            v.description(
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            ),
          ),
          teamId: v.pipe(
            v.string(),
            v.description(
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            ),
          ),
          roomsToRemove: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['8dugqGhuRvCBLdZft'] }))),
            v.description('The room IDs to delete along with the team.'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsAutocomplete: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.partial(
        v.object({
          teams: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                fname: v.string(),
                t: v.string(),
                teamId: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsConvertToChannel: t.procedure
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description('The team ID that you want to convert to a channel.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsAddRooms: t.procedure
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        rooms: v.pipe(
          v.array(v.string()),
          v.description('The IDs of the rooms to be added to the team.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          rooms: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                customFields: v.object({}),
                description: v.string(),
                broadcast: v.boolean(),
                encrypted: v.boolean(),
                federated: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                default: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
                lm: v.string(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    t: v.string(),
                    msg: v.string(),
                    groupable: v.boolean(),
                    blocks: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          blockId: v.string(),
                          callId: v.string(),
                          appId: v.string(),
                        }),
                      ),
                    ),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    rid: v.string(),
                    _updatedAt: v.string(),
                    urls: v.array(v.object({})),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                  }),
                ),
                teamId: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsRemoveRoom: t.procedure
    .input(
      v.partial(
        v.object({
          teamName: v.pipe(
            v.string(),
            v.description(
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            ),
            v.metadata({ examples: ['team01'] }),
          ),
          teamId: v.pipe(
            v.string(),
            v.description(
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            ),
            v.metadata({ examples: ['d8eiFT9fIwfs'] }),
          ),
          roomId: v.pipe(
            v.string(),
            v.description('The room ID to be removed from the team.'),
            v.metadata({ examples: ['8dugqGhuRvCBLdZft'] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          room: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.object({}),
              description: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              federated: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lm: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  t: v.string(),
                  msg: v.string(),
                  groupable: v.boolean(),
                  blocks: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        blockId: v.string(),
                        callId: v.string(),
                        appId: v.string(),
                      }),
                    ),
                  ),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  rid: v.string(),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                }),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdateRoom: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID that you want to update.')),
        isDefault: v.pipe(
          v.boolean(),
          v.description('Sets the room as auto-join (true) or not (false).'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          room: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              customFields: v.object({}),
              description: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              federated: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              lm: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  t: v.string(),
                  msg: v.string(),
                  groupable: v.boolean(),
                  blocks: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        blockId: v.string(),
                        callId: v.string(),
                        appId: v.string(),
                      }),
                    ),
                  ),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  rid: v.string(),
                  _updatedAt: v.string(),
                  urls: v.array(v.object({})),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                }),
              ),
              teamId: v.string(),
              teamDefault: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListRooms: t.procedure
    .input(
      v.partial(
        v.object({
          teamId: v.string(),
          teamName: v.string(),
          type: v.string(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          rooms: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                customFields: v.object({}),
                description: v.string(),
                broadcast: v.boolean(),
                encrypted: v.boolean(),
                federated: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                default: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
                lm: v.string(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    t: v.string(),
                    msg: v.string(),
                    groupable: v.boolean(),
                    blocks: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          blockId: v.string(),
                          callId: v.string(),
                          appId: v.string(),
                        }),
                      ),
                    ),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    rid: v.string(),
                    _updatedAt: v.string(),
                    urls: v.array(v.object({})),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                  }),
                ),
                teamId: v.string(),
                teamDefault: v.boolean(),
              }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListRoomsOfUser: t.procedure
    .input(
      v.object({
        teamName: v.optional(v.string()),
        teamId: v.optional(v.string()),
        userId: v.string(),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          rooms: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                customFields: v.object({}),
                description: v.string(),
                broadcast: v.boolean(),
                encrypted: v.boolean(),
                federated: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                default: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
                lm: v.string(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    t: v.string(),
                    msg: v.string(),
                    groupable: v.boolean(),
                    blocks: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          blockId: v.string(),
                          callId: v.string(),
                          appId: v.string(),
                        }),
                      ),
                    ),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    rid: v.string(),
                    _updatedAt: v.string(),
                    urls: v.array(v.object({})),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                  }),
                ),
                teamId: v.string(),
                teamDefault: v.boolean(),
                isLastOwner: v.boolean(),
              }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListChildren: t.procedure
    .input(
      v.partial(
        v.object({
          teamName: v.string(),
          teamId: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
          filter: v.string(),
          type: v.string(),
          roomId: v.pipe(v.string(), v.metadata({ examples: ['66c82d78237405fc05fc1eef'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.number(), v.integer()),
          data: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                fname: v.string(),
                _updatedAt: v.string(),
                topic: v.string(),
                broadcast: v.boolean(),
                encrypted: v.boolean(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                usersCount: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                default: v.boolean(),
                sysMes: v.boolean(),
                teamId: v.string(),
                teamMain: v.boolean(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _updatedAt: v.string(),
                    urls: v.array(v.partial(v.object({}))),
                    mentions: v.array(v.partial(v.object({}))),
                    channels: v.array(v.partial(v.object({}))),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(v.object({ type: v.string(), value: v.string() })),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                lm: v.string(),
                customFields: v.partial(v.object({})),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsOnline: t.procedure
    .input(v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['5HmCfpoB7jp2uibTC'] })) }))
    .output(
      v.partial(
        v.object({
          online: v.array(v.partial(v.object({ _id: v.string(), username: v.string() }))),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsGetIntegrations: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['6731de043b74d3c57d334d0c'] })),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          integrations: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                enabled: v.boolean(),
                username: v.string(),
                alias: v.string(),
                avatar: v.string(),
                name: v.string(),
                triggerWords: v.array(v.string()),
                urls: v.array(v.string()),
                token: v.string(),
                script: v.string(),
                scriptEnabled: v.boolean(),
                impersonateUser: v.boolean(),
                scriptCompiled: v.string(),
                scriptError: v.string(),
                type: v.string(),
                userId: v.string(),
                channel: v.array(v.string()),
                _createdAt: v.string(),
                _createdBy: v.partial(v.object({ username: v.string(), _id: v.string() })),
                _updatedAt: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddAll: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
        ),
        activeUsersOnly: v.optional(
          v.pipe(v.boolean(), v.description('Add only active users to the room.')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              usernames: v.array(v.string()),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddLeader: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description("The groups's (private channel) ID."),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description("The user's ID."),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddModerator: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description("The groups's (private channel) ID."),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description("The user's ID."),
          v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddOwner: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description("Enter the group's (private channel) ID."),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description("Enter the user's ID."),
          v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsArchive: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsClose: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsCounters: t.procedure
    .input(v.partial(v.object({ roomId: v.string(), roomName: v.string(), userId: v.string() })))
    .output(
      v.partial(
        v.object({
          joined: v.boolean(),
          members: v.pipe(v.number(), v.integer()),
          unreads: v.pipe(v.number(), v.integer()),
          unreadsFrom: v.string(),
          msgs: v.pipe(v.number(), v.integer()),
          latest: v.string(),
          userMentions: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsCreate: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the new private group.'),
          v.metadata({ examples: ['groupname'] }),
        ),
        readOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set if the private channel is read-only or not. The default value is false.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['rocket.cat'] }))),
            v.description('The users to add to the private channel when it is created.'),
          ),
        ),
        excludeSelf: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
            ),
          ),
        ),
        abacAttributes: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            ),
            v.metadata({ examples: [{ clearance: ['secret'] }] }),
          ),
        ),
        extraData: v.optional(
          v.pipe(
            v.partial(
              v.object({
                broadcast: v.pipe(
                  v.boolean(),
                  v.description('Whether the group should be a broadcast group. False by default.'),
                ),
                encrypted: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
                  ),
                ),
                teamId: v.pipe(
                  v.string(),
                  v.description(
                    'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
                  ),
                ),
                xmppFederated: v.pipe(
                  v.boolean(),
                  v.description(
                    "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              usersCount: v.pipe(v.number(), v.integer()),
              abacAttributes: v.pipe(
                v.array(v.partial(v.object({ key: v.string(), values: v.array(v.string()) }))),
                v.description(
                  "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
                ),
              ),
              xmppFederation: XmppFederationSchema,
            }),
          ),
          skippedMembers: v.pipe(
            v.array(v.string()),
            v.description(
              "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsDelete: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description(
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            ),
            v.metadata({ examples: ['private-abc'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsHistory: t.procedure
    .input(
      v.object({
        roomId: v.string(),
        latest: v.optional(v.string()),
        oldest: v.optional(v.string()),
        inclusive: v.optional(v.boolean()),
        unreads: v.optional(v.boolean()),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                _updatedAt: v.string(),
                t: v.string(),
                groupable: v.boolean(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsInfo: t.procedure
    .input(v.partial(v.object({ roomId: v.string(), roomName: v.string() })))
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              fname: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              customFields: v.object({}),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              ts: v.string(),
              ro: v.boolean(),
              default: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsInvite: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description('The group name. This parameter is required if no `roomId` is provided.'),
            v.metadata({ examples: ['private-abc'] }),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
            ),
            v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
            ),
            v.metadata({ examples: ['john.doe'] }),
          ),
          userIds: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
            ),
            v.metadata({ examples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']] }),
          ),
          usernames: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
            ),
            v.metadata({ examples: [['john.doe', 'jane.doe']] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              ts: v.string(),
              t: v.string(),
              name: v.string(),
              usernames: v.array(v.string()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              msgs: v.pipe(v.number(), v.integer()),
              _updatedAt: v.string(),
              lm: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsKick: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the private room ID from which you want to remove the user.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('Enter the user ID that you want to remove.'),
          v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              usernames: v.array(v.string()),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsLeave: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The group ID that you want to leave.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              usernames: v.array(v.string()),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsListAll: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          groups: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                fname: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                customFields: v.partial(v.object({ companyId: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsList: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          groups: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                t: v.string(),
                msgs: v.pipe(v.number(), v.integer()),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                ts: v.string(),
                ro: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsMembers: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          status: v.array(v.string()),
          filter: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                status: v.string(),
                name: v.string(),
                utcOffset: v.pipe(v.number(), v.integer()),
                username: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsMessages: t.procedure
    .input(
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          mentionIds: v.string(),
          starredIds: v.string(),
          pinned: v.boolean(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                reactions: v.partial(
                  v.object({
                    ':frowning2:': v.partial(v.object({ usernames: v.array(v.string()) })),
                  }),
                ),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                starred: v.partial(v.object({ _id: v.string() })),
                t: v.string(),
                groupable: v.boolean(),
                attachments: v.array(AttachmentSchema),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsModerators: t.procedure
    .input(v.partial(v.object({ roomId: v.string(), roomName: v.string() })))
    .output(v.partial(v.object({ moderators: v.array(v.object({})), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsOpen: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveLeader: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The user ID.'),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveModerator: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description(
            'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
          ),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveOwner: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user to be removed as owner '),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRename: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The new name of the private group. It can not be the same as another or the existing name.',
          ),
          v.metadata({ examples: ['newname'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              usernames: v.array(v.string()),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetAnnouncement: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        announcement: v.pipe(
          v.string(),
          v.description('The announcement to set for the private group.'),
          v.metadata({ examples: ['Test announcement'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ announcement: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetCustomFields: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['euzoT67Gx6nXcn66M'] }),
        ),
        customFields: v.pipe(
          v.object({}),
          v.description('The custom fields to set for the private group.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              _updatedAt: v.string(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sidepanel: v.partial(v.object({ items: v.array(v.string()) })),
              teamId: v.string(),
              teamMain: v.boolean(),
              rolePrioritiesCreated: v.pipe(v.number(), v.integer()),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.partial(v.object({}))),
                  mentions: v.array(v.partial(v.object({}))),
                  channels: v.array(v.partial(v.object({}))),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              lm: v.string(),
              encrypted: v.boolean(),
              e2eKeyId: v.string(),
              retention: v.partial(v.object({ enabled: v.boolean(), overrideGlobal: v.boolean() })),
              announcement: v.string(),
              announcementDetails: v.string(),
              customFields: v.partial(v.object({ company: v.string() })),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetDescription: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Enter a description for the private channel.'),
          v.metadata({ examples: ['Test description'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ description: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetPurpose: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.description('The private group ID.')),
        purpose: v.pipe(v.string(), v.description('The group purpose')),
      }),
    )
    .output(v.partial(v.object({ purpose: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetReadOnly: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMei5LbX'] }),
        ),
        readOnly: v.pipe(
          v.boolean(),
          v.description('Boolean to represent the group read-only status'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              usernames: v.array(v.string()),
              joinCodeRequired: v.boolean(),
              muted: v.array(v.object({})),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetTopic: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        topic: v.pipe(
          v.string(),
          v.description("Enter the group's topic."),
          v.metadata({ examples: ['QA discussions'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ topic: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetType: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
        ),
        type: v.pipe(v.string(), v.description('Enter the group type.')),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              sysMes: v.boolean(),
              _updatedAt: v.string(),
              usernames: v.array(v.string()),
              joinCodeRequired: v.boolean(),
              muted: v.array(v.object({})),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsUnarchive: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room ID that you want to unarchive.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsFiles: t.procedure
    .input(
      v.partial(
        v.object({
          roomName: v.string(),
          roomId: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
          typeGroup: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          files: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                size: v.pipe(v.number(), v.integer()),
                type: v.string(),
                rid: v.string(),
                description: v.string(),
                store: v.string(),
                complete: v.boolean(),
                uploading: v.boolean(),
                extension: v.string(),
                progress: v.pipe(v.number(), v.integer()),
                user: v.partial(
                  v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                ),
                _updatedAt: v.string(),
                instanceId: v.string(),
                etag: v.string(),
                path: v.string(),
                token: v.string(),
                uploadedAt: v.string(),
                url: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetEncrypted: t.procedure
    .input(
      v.object({
        encrypted: v.pipe(v.boolean(), v.description('Whether or not to encrypt the room.')),
        roomId: v.pipe(
          v.string(),
          v.description(
            'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              _id: v.string(),
              fname: v.string(),
              description: v.string(),
              broadcast: v.boolean(),
              encrypted: v.boolean(),
              teamMain: v.boolean(),
              name: v.string(),
              t: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              u: v.partial(v.object({ _id: v.string(), username: v.string() })),
              ts: v.string(),
              ro: v.boolean(),
              teamId: v.string(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsConvertToTeam: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the private channel that you want to convert to a private team.'),
          v.metadata({ examples: ['JZ8Y2dLfYhsg323Rf'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          team: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              type: v.pipe(v.number(), v.integer()),
              createdAt: v.string(),
              createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _updatedAt: v.string(),
              roomId: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsRoles: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['67ade8ef57422a89b02e2ce3'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          roles: v.array(
            v.partial(
              v.object({
                rid: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                roles: v.array(v.string()),
                _id: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Directory: t.procedure
    .input(
      v.partial(
        v.object({
          text: v.string(),
          type: v.string(),
          workspace: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          result: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                createdAt: v.string(),
                emails: v.array(
                  v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                ),
                name: v.string(),
                username: v.string(),
                avatarETag: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsOpen: t.procedure
    .input(v.object({ roomId: v.pipe(v.string(), v.description('The ID of the room to open.')) }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsHide: t.procedure
    .input(v.partial(v.object({ roomId: v.string() })))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FindOrCreateInvite: t.procedure
    .input(
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID that the invite is being created for.')),
        days: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of days that the invite will be valid for. Send `0` for unlimited.',
          ),
        ),
        maxUses: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of times that the invite can be used. Send `0` for unlimited.'),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            _id: v.string(),
            days: v.pipe(v.number(), v.integer()),
            maxUses: v.pipe(v.number(), v.integer()),
            rid: v.string(),
            userId: v.string(),
            createdAt: v.string(),
            expires: v.nullable(v.string()),
            uses: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsRoles: t.procedure
    .input(
      v.object({ rid: v.pipe(v.string(), v.metadata({ examples: ['658282732dd9f928ad989e98'] })) }),
    )
    .output(
      v.partial(
        v.object({
          roles: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                roles: v.array(v.string()),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsIsMember: t.procedure
    .input(v.object({ roomId: v.string(), userId: v.string() }))
    .output(v.partial(v.object({ isMember: v.boolean(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPagination: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.any()),
        selector: v.pipe(v.string(), v.metadata({ examples: ['{"name":"api"}'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          items: v.array(
            v.partial(
              v.object({ _id: v.string(), fname: v.string(), name: v.string(), t: v.string() }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMediaRid: t.procedure
    .input(
      v.object({ rid: v.pipe(v.string(), v.metadata({ examples: ['674eca3e43725ce31dd9a2e8'] })) }),
    )
    .output(
      v.partial(
        v.object({
          file: v.partial(v.object({ _id: v.string(), url: v.string() })),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMediaConfirmRidFileId: t.procedure
    .input(
      v.object({
        rid: v.pipe(v.string(), v.metadata({ examples: ['66cd971f6fcbb8e8b3cf8e69'] })),
        fileId: v.pipe(v.string(), v.metadata({ examples: ['69424442ddfe6ceaf280f93f'] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Enter a file description.'),
            v.metadata({ examples: ['file description'] }),
          ),
        ),
        fileName: v.optional(
          v.pipe(
            v.string(),
            v.description('Overrides the file name stored during upload.'),
            v.metadata({ examples: ['renamed-file.jpg'] }),
          ),
        ),
        fileContent: v.optional(
          v.pipe(v.object({}), v.description('Overrides the file content stored during upload.')),
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The emoji you enter will be displayed as the avatar when the message is sent.',
            ),
            v.metadata({ examples: [':one:'] }),
          ),
        ),
        groupable: v.optional(
          v.pipe(v.boolean(), v.description('Whether or not multiple messages can be grouped.')),
        ),
        msg: v.optional(
          v.pipe(
            v.string(),
            v.description('Enter a message to be sent with the file.'),
            v.metadata({ examples: ['hello world'] }),
          ),
        ),
        tmid: v.optional(
          v.pipe(
            v.string(),
            v.description('If you want to send the file to a thread, enter the thread ID here.'),
            v.metadata({ examples: ['ZSnsznbWKqppnRny5'] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
            ),
            v.metadata({ examples: ['https://picsum.photos/200'] }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
            ),
            v.metadata({ examples: ['test user'] }),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            ),
            v.metadata({ examples: ['{\\"priority\\": \\"low\\"}'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              ts: v.string(),
              msg: v.string(),
              file: v.partial(
                v.object({
                  _id: v.string(),
                  name: v.string(),
                  type: v.string(),
                  size: v.pipe(v.number(), v.integer()),
                  format: v.string(),
                }),
              ),
              files: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    name: v.string(),
                    type: v.string(),
                    size: v.pipe(v.number(), v.integer()),
                    format: v.string(),
                  }),
                ),
              ),
              attachments: v.array(
                v.partial(
                  v.object({
                    title: v.string(),
                    title_link: v.string(),
                    title_link_download: v.boolean(),
                    image_dimensions: v.partial(
                      v.object({
                        width: v.pipe(v.number(), v.integer()),
                        height: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    image_preview: v.string(),
                    image_url: v.string(),
                    image_type: v.string(),
                    image_size: v.pipe(v.number(), v.integer()),
                    type: v.string(),
                  }),
                ),
              ),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              _updatedAt: v.string(),
              urls: v.array(v.partial(v.object({}))),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UploadsDelete: t.procedure
    .input(
      v.object({
        fileId: v.pipe(
          v.string(),
          v.description(
            "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
          ),
          v.metadata({ examples: ['699e6b8a8eddae7c5eaed9c3'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ deletedFiles: v.array(v.string()), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ListInvites: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            _id: v.string(),
            days: v.pipe(v.number(), v.integer()),
            maxUses: v.pipe(v.number(), v.integer()),
            rid: v.string(),
            userId: v.string(),
            createdAt: v.string(),
            expires: v.nullable(v.string()),
            uses: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RemoveInviteId: t.procedure
    .input(v.object({ _id: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UseInviteToken: t.procedure
    .input(v.object({ token: v.pipe(v.string(), v.description('The invite token to use.')) }))
    .output(
      v.partial(
        v.object({
          room: v.pipe(
            v.partial(v.object({ _id: v.string(), name: v.string(), topic: v.string() })),
            v.description('The room information.'),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsRidAttributes: t.procedure
    .input(
      v.partial(
        v.object({
          attributes: v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
            ),
            v.metadata({ examples: [{ department: ['navControl'] }] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacRoomsRidAttributes: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbacRoomsRidAttributesKey: t.procedure
    .input(v.partial(v.object({ values: v.array(v.string()) })))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsRidAttributesKey: t.procedure
    .input(v.partial(v.object({ values: v.array(v.string()) })))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacRoomsRidAttributesKey: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributes: t.procedure
    .input(
      v.partial(
        v.object({ offset: v.number(), count: v.number(), key: v.string(), values: v.string() }),
      ),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          attributes: v.array(
            v.partial(v.object({ _id: v.string(), key: v.string(), values: v.array(v.string()) })),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacAttributes: t.procedure
    .input(v.partial(v.object({ key: v.string(), values: v.array(v.string()) })))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacUsersSync: t.procedure
    .input(
      v.partial(
        v.object({
          usernames: v.array(v.string()),
          ids: v.array(v.string()),
          emails: v.array(v.string()),
          ldapIds: v.array(v.string()),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesId: t.procedure
    .output(
      v.partial(v.object({ success: v.boolean(), key: v.string(), values: v.array(v.string()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbacAttributesId: t.procedure
    .input(
      v.object({
        key: v.pipe(v.string(), v.metadata({ examples: ['my_department'] })),
        values: v.pipe(v.array(v.string()), v.metadata({ examples: [['eng', 'sales']] })),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacAttributesId: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesKeyIsInUse: t.procedure
    .output(v.partial(v.object({ success: v.boolean(), inUse: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesListKeys: t.procedure
    .output(
      v.partial(
        v.object({
          data: v.array(v.partial(v.object({ key: v.string(), label: v.string() }))),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesListAssignable: t.procedure
    .input(v.partial(v.object({ rid: v.string() })))
    .output(
      v.partial(
        v.object({
          attributes: v.array(
            v.partial(v.object({ key: v.string(), values: v.array(v.string()) })),
          ),
          requiredKeys: v.array(v.string()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacRooms: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.number(),
          count: v.number(),
          filter: v.string(),
          filterType: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          rooms: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                t: v.string(),
                abacAttributes: v.array(
                  v.partial(v.object({ key: v.string(), values: v.array(v.string()) })),
                ),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsEvaluateMembership: t.procedure
    .input(
      v.object({
        members: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
            ),
            v.metadata({ examples: [['jane.doe', 'john.roe']] }),
          ),
        ),
        excludeSelf: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
        rid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
            ),
            v.metadata({ examples: ['64f0a1c2b3d4e5f6a7b8c9d0'] }),
          ),
        ),
        attributes: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
          ),
          v.metadata({ examples: [{ clearance: ['secret'] }] }),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Existing room form only. Text to search members by. Matches the username or the name.',
            ),
            v.metadata({ examples: ['jane'] }),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.picklist(['loses', 'retains']),
            v.description(
              'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
            ),
            v.metadata({ examples: ['loses'] }),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.partial(v.object({ _id: v.string(), username: v.string() })),
            v.description(
              'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
            ),
            v.metadata({ examples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          compliant: v.pipe(
            v.array(
              v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            ),
            v.description('New room form. Users who would be added.'),
          ),
          nonCompliant: v.pipe(
            v.array(
              v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            ),
            v.description('New room form. Users who would be skipped.'),
          ),
          inconclusive: v.pipe(
            v.array(
              v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            ),
            v.description('New room form. Users whose access could not be decided.'),
          ),
          creator: v.pipe(
            v.picklist(['compliant', 'nonCompliant', 'inconclusive']),
            v.description("New room form. The caller's verdict."),
          ),
          members: v.pipe(
            v.array(
              v.partial(
                v.object({
                  _id: v.string(),
                  username: v.string(),
                  name: v.string(),
                  verdict: v.picklist(['compliant', 'nonCompliant', 'inconclusive']),
                  roles: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "The member's room roles, for example `owner`. Omitted for members without a room role.",
                    ),
                  ),
                }),
              ),
            ),
            v.description('Existing room form. The evaluated members on this page.'),
          ),
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Existing room form. Number of members returned on this page.'),
          ),
          checked: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Existing room form. Number of members checked to build this page.'),
          ),
          total: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Existing room form. Total number of room members, when known.'),
          ),
          next: v.pipe(
            v.partial(v.object({ _id: v.string(), username: v.string() })),
            v.description(
              'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
            ),
          ),
          editor: v.pipe(
            v.picklist(['compliant', 'nonCompliant', 'inconclusive']),
            v.description(
              "Existing room form, first page only. The caller's verdict when the caller is a room member.",
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAudit: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.string(),
          end: v.string(),
          actor: v.string(),
          offset: v.number(),
          count: v.number(),
          sort: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          events: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                ts: v.string(),
                t: v.pipe(
                  v.string(),
                  v.description(
                    'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
                  ),
                ),
                actor: v.partial(
                  v.object({
                    type: v.string(),
                    _id: v.string(),
                    username: v.string(),
                    ip: v.string(),
                    useragent: v.string(),
                  }),
                ),
                data: v.pipe(
                  v.array(v.partial(v.object({ key: v.string(), value: v.any() }))),
                  v.description(
                    'Event details as a list of key and value pairs. The keys depend on the event type.',
                  ),
                ),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacPdpHealth: t.procedure
    .output(
      v.partial(
        v.object({
          available: v.pipe(
            v.literal(true),
            v.description('Indicates whether the PDP is available.'),
          ),
          message: v.pipe(v.string(), v.description('Health check message.')),
          success: v.pipe(v.boolean(), v.description('Indicates if the request was successful.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsGet: t.procedure
    .input(
      v.partial(
        v.object({
          updatedSince: v.pipe(v.string(), v.metadata({ examples: ['2017-11-25T15:08:17.248Z'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          update: v.array(SubscriptionSchema),
          remove: v.array(v.object({})),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsGetOne: t.procedure
    .input(
      v.object({ roomId: v.pipe(v.string(), v.metadata({ examples: ['ByehQjC44FwMeiLbX'] })) }),
    )
    .output(v.partial(v.object({ subscription: SubscriptionSchema, success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsRead: t.procedure
    .input(
      v.union([
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The room ID.'),
            v.metadata({ examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'] }),
          ),
          readThreads: v.optional(v.boolean()),
        }),
        v.object({
          rid: v.pipe(
            v.string(),
            v.description('The room ID.'),
            v.metadata({ examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'] }),
          ),
          readThreads: v.optional(v.boolean()),
        }),
      ]),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsUnread: t.procedure
    .input(
      v.union([
        v.object({ roomId: v.pipe(v.string(), v.description('The room ID.')) }),
        v.object({
          firstUnreadMessage: v.pipe(
            v.looseObject({
              _id: v.optional(v.pipe(v.string(), v.description('The message ID.'))),
            }),
            v.check((input) => [' _id'].every((key) => key in input)),
          ),
        }),
      ]),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
