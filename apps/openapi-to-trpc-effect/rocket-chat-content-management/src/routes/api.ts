import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1EmojiCustomAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['emoji-one'] })),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emojis: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                aliases: Schema.optionalKey(Schema.Array(Schema.String)),
                extension: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomCreate: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emojiId: Schema.String.annotate({ description: 'Enter the emoji ID to delete.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmojiCustomList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emojis: Schema.optionalKey(
            Schema.Struct({
              update: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    aliases: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    extension: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              remove: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    aliases: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    extension: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomSoundsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sounds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                extension: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsCreate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sound: Schema.optionalKey(Schema.Struct({ _id: Schema.optionalKey(Schema.String) })),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomUserStatusList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          _id: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                statusType: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the custom status.' }),
          statusType: Schema.String.annotate({
            description:
              'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customUserStatus: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              statusType: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({ description: 'The `_id` of the custom status.' }),
          name: Schema.String.annotate({ description: 'The updated name of the custom status.' }),
          statusType: Schema.String.annotate({
            description: 'The updated `statusType` of the custom status',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customUserStatus: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              statusType: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customUserStatusId: Schema.String.annotate({
            description: 'The `_id` of the custom status',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AssetsSetAsset: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AssetsUnsetAsset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetName: Schema.String.annotate({
            description:
              'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
          }),
          refreshAllClients: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true if all clients must be refreshed to immediately apply the changes.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({
            description:
              'The ID of the custom sound to delete. Must be at least one character long.',
            jsonSchemaExamples: ['65462caea2f73c7460e18f83'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomSoundsGetOne: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean),
          sound: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              extension: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
