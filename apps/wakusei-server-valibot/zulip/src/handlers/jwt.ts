import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.strictObject({
          result: v.optional(v.any()),
          msg: v.optional(v.any()),
          ignored_parameters_unsupported: v.optional(v.any()),
          api_key: v.pipe(
            v.string(),
            v.description('The API key that can be used to authenticate as the requested user.\n'),
          ),
          email: v.pipe(
            v.string(),
            v.description('The email address of the user who owns the API key.\n'),
          ),
          user: v.optional(
            v.pipe(
              v.intersect([
                UserBaseSchema,
                v.partial(
                  v.strictObject({
                    user_id: v.any(),
                    delivery_email: v.nullable(v.any()),
                    email: v.any(),
                    full_name: v.any(),
                    date_joined: v.any(),
                    is_active: v.any(),
                    is_owner: v.any(),
                    is_admin: v.any(),
                    is_guest: v.any(),
                    is_bot: v.any(),
                    bot_type: v.nullable(v.any()),
                    bot_owner_id: v.nullable(v.any()),
                    role: v.any(),
                    timezone: v.any(),
                    avatar_url: v.nullable(v.any()),
                    avatar_version: v.any(),
                    is_imported_stub: v.any(),
                  }),
                ),
              ]),
              v.description(
                'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
