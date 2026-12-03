import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1EmojiCustomAll: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ examples: ['emoji-one'] })
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        emojis: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              aliases: z.array(z.string()).exactOptional(),
              extension: z.string().exactOptional(),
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
  postApiV1EmojiCustomCreate: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomDelete: t.procedure
    .input(z.object({ emojiId: z.string().meta({ description: 'Enter the emoji ID to delete.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmojiCustomList: t.procedure
    .input(
      z.object({
        updatedSince: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        emojis: z
          .object({
            update: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  aliases: z.array(z.object({})).exactOptional(),
                  extension: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            remove: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  aliases: z.array(z.object({})).exactOptional(),
                  extension: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomUpdate: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomSoundsList: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        name: z.string().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        sounds: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              extension: z.string().exactOptional(),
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
  postApiV1CustomSoundsCreate: t.procedure
    .output(
      z.object({
        sound: z.object({ _id: z.string().exactOptional() }).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsUpdate: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomUserStatusList: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        _id: z.string().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        statuses: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              statusType: z.string().exactOptional(),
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
  postApiV1CustomUserStatusCreate: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the custom status.' }),
        statusType: z
          .string()
          .meta({
            description:
              'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
          }),
      }),
    )
    .output(
      z.object({
        customUserStatus: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            statusType: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusUpdate: t.procedure
    .input(
      z.object({
        _id: z.string().meta({ description: 'The `_id` of the custom status.' }),
        name: z.string().meta({ description: 'The updated name of the custom status.' }),
        statusType: z
          .string()
          .meta({ description: 'The updated `statusType` of the custom status' }),
      }),
    )
    .output(
      z.object({
        customUserStatus: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            statusType: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusDelete: t.procedure
    .input(
      z.object({
        customUserStatusId: z.string().meta({ description: 'The `_id` of the custom status' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AssetsSetAsset: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AssetsUnsetAsset: t.procedure
    .input(
      z.object({
        assetName: z
          .string()
          .meta({
            description:
              'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
          }),
        refreshAllClients: z
          .boolean()
          .meta({
            description:
              'Set to true if all clients must be refreshed to immediately apply the changes.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsDelete: t.procedure
    .input(
      z.object({
        _id: z
          .string()
          .meta({
            description:
              'The ID of the custom sound to delete. Must be at least one character long.',
            examples: ['65462caea2f73c7460e18f83'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomSoundsGetOne: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        sound: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
