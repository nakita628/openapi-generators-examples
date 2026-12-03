import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1EmojiCustomAll: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['emoji-one'] })),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          emojis: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                aliases: v.array(v.string()),
                extension: v.string(),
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
  postApiV1EmojiCustomCreate: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomDelete: t.procedure
    .input(
      v.object({ emojiId: v.pipe(v.string(), v.description('Enter the emoji ID to delete.')) }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmojiCustomList: t.procedure
    .input(
      v.partial(v.object({ updatedSince: v.string(), _updatedAt: v.string(), _id: v.string() })),
    )
    .output(
      v.partial(
        v.object({
          emojis: v.partial(
            v.object({
              update: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    name: v.string(),
                    aliases: v.array(v.object({})),
                    extension: v.string(),
                    _updatedAt: v.string(),
                  }),
                ),
              ),
              remove: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    name: v.string(),
                    aliases: v.array(v.object({})),
                    extension: v.string(),
                    _updatedAt: v.string(),
                  }),
                ),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomUpdate: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomSoundsList: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          name: v.string(),
          sort: v.any(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          sounds: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                extension: v.string(),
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
  postApiV1CustomSoundsCreate: t.procedure
    .output(
      v.partial(
        v.object({ sound: v.partial(v.object({ _id: v.string() })), success: v.boolean() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsUpdate: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomUserStatusList: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          _id: v.string(),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          statuses: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                statusType: v.string(),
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
  postApiV1CustomUserStatusCreate: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the custom status.')),
        statusType: v.pipe(
          v.string(),
          v.description(
            'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          customUserStatus: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              statusType: v.string(),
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
  postApiV1CustomUserStatusUpdate: t.procedure
    .input(
      v.object({
        _id: v.pipe(v.string(), v.description('The `_id` of the custom status.')),
        name: v.pipe(v.string(), v.description('The updated name of the custom status.')),
        statusType: v.pipe(
          v.string(),
          v.description('The updated `statusType` of the custom status'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          customUserStatus: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              statusType: v.string(),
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
  postApiV1CustomUserStatusDelete: t.procedure
    .input(
      v.object({
        customUserStatusId: v.pipe(v.string(), v.description('The `_id` of the custom status')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AssetsSetAsset: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AssetsUnsetAsset: t.procedure
    .input(
      v.object({
        assetName: v.pipe(
          v.string(),
          v.description(
            'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
          ),
        ),
        refreshAllClients: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true if all clients must be refreshed to immediately apply the changes.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsDelete: t.procedure
    .input(
      v.object({
        _id: v.pipe(
          v.string(),
          v.description(
            'The ID of the custom sound to delete. Must be at least one character long.',
          ),
          v.metadata({ examples: ['65462caea2f73c7460e18f83'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomSoundsGetOne: t.procedure
    .input(v.object({ _id: v.string() }))
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          sound: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              extension: v.string(),
              _updatedAt: v.string(),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
