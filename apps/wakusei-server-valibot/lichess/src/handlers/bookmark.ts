import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBookmarkGameId = os
  .route({
    method: 'POST',
    path: '/bookmark/{gameId}',
    tags: ['Games'],
    summary: 'Bookmark a game',
    description:
      'Add or remove a bookmark on a game, for the logged in user.\nBy default, the bookmark is toggled: added if absent, removed if present.\nUse the `v` parameter to explicitly set the bookmark instead, making the request idempotent.\nBookmarked games can be downloaded with the [export your bookmarked games](#tag/games/GET/api/games/export/bookmarks) endpoint.\n',
    successStatus: 204,
    successDescription: 'The bookmark was successfully added or removed.',
  })
  .input(
    v.object({
      gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
      v: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
