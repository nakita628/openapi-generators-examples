import { os } from '@orpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, UserBaseSchema } from '../components'

export const postJwtFetchApiKey = os
  .route({
    method: 'POST',
    path: '/jwt/fetch_api_key',
    tags: ['authentication'],
    summary: 'Fetch an API key (JWT)',
    description:
      'This API endpoint is used by clients to implement JSON Web Token\n(JWT) authentication. Given a JWT identifying a Zulip user, it\nreturns a Zulip API key that the client can use to make requests\nas the user.\n\n!!! warn ""\n\n    **Note:** This endpoint is only useful for Zulip servers/organizations\n    with [JSON web token authentication][prod-jwt-auth] enabled.\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to manage API keys manually.\n\n**Changes**: New in Zulip 7.0 (feature level 160).\n\n[prod-jwt-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#json-web-tokens-jwt\n',
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          api_key: z
            .string()
            .meta({
              description: 'The API key that can be used to authenticate as the requested user.\n',
            }),
          email: z
            .string()
            .meta({ description: 'The email address of the user who owns the API key.\n' }),
          user: z
            .intersection(
              UserBaseSchema,
              z.strictObject({
                user_id: z.any().exactOptional(),
                delivery_email: z.any().nullable().exactOptional(),
                email: z.any().exactOptional(),
                full_name: z.any().exactOptional(),
                date_joined: z.any().exactOptional(),
                is_active: z.any().exactOptional(),
                is_owner: z.any().exactOptional(),
                is_admin: z.any().exactOptional(),
                is_guest: z.any().exactOptional(),
                is_bot: z.any().exactOptional(),
                bot_type: z.any().nullable().exactOptional(),
                bot_owner_id: z.any().nullable().exactOptional(),
                role: z.any().exactOptional(),
                timezone: z.any().exactOptional(),
                avatar_url: z.any().nullable().exactOptional(),
                avatar_version: z.any().exactOptional(),
                is_imported_stub: z.any().exactOptional(),
              }),
            )
            .meta({
              description:
                'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
              email: 'hamlet@zulip.com',
              msg: '',
              result: 'success',
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
