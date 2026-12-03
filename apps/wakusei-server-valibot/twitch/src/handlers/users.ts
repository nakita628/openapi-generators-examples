import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetUserActiveExtensionsResponseSchema,
  GetUserBlockListResponseSchema,
  GetUserExtensionsResponseSchema,
  GetUsersResponseSchema,
  UpdateUserExtensionsBodySchema,
  UpdateUserExtensionsResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Gets information about one or more users.',
    description:
      'Gets information about one or more users.  \n  \nYou may look up users using their user ID, login name, or both but the sum total of the number of users you may look up is 100\\. For example, you may specify 50 IDs and 50 names or 100 IDs or names, but you cannot specify 100 IDs and 100 names.  \n  \nIf you don’t specify IDs or login names, the request returns information about the user in the access token if you specify a user access token.  \n  \nTo include the user’s verified email address in the response, you must use a user access token that includes the **user:read:email** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the specified users’ information.',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      login: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GetUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsers = os
  .route({
    method: 'PUT',
    path: '/users',
    tags: ['Users'],
    summary: 'Updates the user’s information.',
    description:
      'Updates the specified user’s information. The user ID in the OAuth token identifies the user whose information you want to update.\n\nTo include the user’s verified email address in the response, the user access token must also include the **user:read:email** scope.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit** scope.',
    successDescription: "Successfully updated the specified user's information.",
  })
  .input(v.object({ description: v.optional(v.string()) }))
  .output(UpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersBlocks = os
  .route({
    method: 'GET',
    path: '/users/blocks',
    tags: ['Users'],
    summary: 'Gets the list of users that the broadcaster has blocked.',
    description:
      'Gets the list of users that the broadcaster has blocked. [Read More](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:blocked\\_users** scope.',
    successDescription: "Successfully retrieved the broadcaster's list of blocked users.",
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      after: v.optional(v.string()),
    }),
  )
  .output(GetUserBlockListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersBlocks = os
  .route({
    method: 'PUT',
    path: '/users/blocks',
    tags: ['Users'],
    summary:
      'Blocks the specified user from interacting with or having contact with the broadcaster.',
    description:
      'Blocks the specified user from interacting with or having contact with the broadcaster. The user ID in the OAuth token identifies the broadcaster who is blocking the user.\n\nTo learn more about blocking users, see [Block Other Users on Twitch](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
    successStatus: 204,
    successDescription:
      "Successfully blocked the user.\n\n__Examples__\n\n_Request:_\n\nBlocks the specified user.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/users/blocks?target_user_id=198704263' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
  })
  .input(
    v.object({
      target_user_id: v.string(),
      source_context: v.optional(v.picklist(['chat', 'whisper'])),
      reason: v.optional(v.picklist(['harassment', 'spam', 'other'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersBlocks = os
  .route({
    method: 'DELETE',
    path: '/users/blocks',
    tags: ['Users'],
    summary: 'Removes the user from the broadcaster’s list of blocked users.',
    description:
      'Removes the user from the broadcaster’s list of blocked users. The user ID in the OAuth token identifies the broadcaster who’s removing the block.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
    successStatus: 204,
    successDescription:
      "Successfully removed the block.\n\n__Examples__\n\n_Request:_\n\nUnblocks the specified user.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/users/blocks?target_user_id=198704263' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
  })
  .input(v.object({ target_user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersExtensionsList = os
  .route({
    method: 'GET',
    path: '/users/extensions/list',
    tags: ['Users'],
    summary:
      'Gets a list of all extensions (both active and inactive) that the broadcaster has installed.',
    description:
      'Gets a list of all extensions (both active and inactive) that the broadcaster has installed. The user ID in the access token identifies the broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **user:edit:broadcast** scope. To include inactive extensions, you must include the **user:edit:broadcast** scope.',
    successDescription: "Successfully retrieved the user's installed extensions.",
  })
  .output(GetUserExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersExtensions = os
  .route({
    method: 'GET',
    path: '/users/extensions',
    tags: ['Users'],
    summary:
      'Gets the active extensions that the broadcaster has installed for each configuration.',
    description:
      'Gets the active extensions that the broadcaster has installed for each configuration.\n\nNOTE: To include extensions that you have under development, you must specify a user access token that includes the **user:read:broadcast** or **user:edit:broadcast** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: "Successfully retrieved the user's active extensions.",
  })
  .input(v.object({ user_id: v.optional(v.string()) }))
  .output(GetUserActiveExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersExtensions = os
  .route({
    method: 'PUT',
    path: '/users/extensions',
    tags: ['Users'],
    summary: 'Updates an installed extension’s information.',
    description:
      'Updates an installed extension’s information. You can update the extension’s activation state, ID, and version number. The user ID in the access token identifies the broadcaster whose extensions you’re updating.\n\nNOTE: If you try to activate an extension under multiple extension types, the last write wins (and there is no guarantee of write order).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit:broadcast** scope.',
    successDescription: 'Successfully updated the active extensions.',
  })
  .input(UpdateUserExtensionsBodySchema)
  .output(UpdateUserExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
