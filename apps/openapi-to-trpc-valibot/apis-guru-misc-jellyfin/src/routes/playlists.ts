import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  PlaylistCreationResultSchema,
} from '../components'

const t = initTRPC.create()

export const PlaylistsRouter = t.router({
  postPlaylists: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.nullable(v.string()), v.description('The playlist name.')),
          ids: v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('The item ids.'),
          ),
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The user id.'),
          ),
          mediaType: v.pipe(v.nullable(v.string()), v.description('The media type.')),
          Ids: v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('Gets or sets item ids to add to the playlist.'),
          ),
          MediaType: v.pipe(v.nullable(v.string()), v.description('Gets or sets the media type.')),
          Name: v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the name of the new playlist.'),
          ),
          UserId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the user id.'),
          ),
        }),
      ),
    )
    .output(PlaylistCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsIdInstantMix: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdItems: t.procedure
    .input(
      v.object({
        playlistId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The playlist id.'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItems: t.procedure
    .input(
      v.object({
        playlistId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The playlist id.'),
        ),
        ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('Item id, comma delimited.'),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The userId.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistIdItems: t.procedure
    .input(
      v.object({
        playlistId: v.pipe(v.string(), v.description('The playlist id.')),
        entryIds: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('The item ids, comma delimited.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndex: t.procedure
    .input(
      v.object({
        playlistId: v.pipe(v.string(), v.description('The playlist id.')),
        itemId: v.pipe(v.string(), v.description('The item id.')),
        newIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The new index.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
