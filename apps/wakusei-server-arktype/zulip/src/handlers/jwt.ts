import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        api_key: type('string').describe(
          'The API key that can be used to authenticate as the requested user.\n',
        ),
        email: type('string').describe('The email address of the user who owns the API key.\n'),
        'user?': type(UserBaseSchema)
          .and(
            type({
              'user_id?': 'unknown',
              'delivery_email?': 'unknown | null',
              'email?': 'unknown',
              'full_name?': 'unknown',
              'date_joined?': 'unknown',
              'is_active?': 'unknown',
              'is_owner?': 'unknown',
              'is_admin?': 'unknown',
              'is_guest?': 'unknown',
              'is_bot?': 'unknown',
              'bot_type?': 'unknown | null',
              'bot_owner_id?': 'unknown | null',
              'role?': 'unknown',
              'timezone?': 'unknown',
              'avatar_url?': 'unknown | null',
              'avatar_version?': 'unknown',
              'is_imported_stub?': 'unknown',
              '+': 'reject',
            }),
          )
          .describe(
            'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
          ),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
