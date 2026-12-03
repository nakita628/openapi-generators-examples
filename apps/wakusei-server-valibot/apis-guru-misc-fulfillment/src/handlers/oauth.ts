import { os } from '@orpc/server'
import * as v from 'valibot'

export const postOauthAccessToken = os
  .route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['Auth'],
    summary: 'Generate an Access Token',
    description:
      'By default tokens are valid for 7 days while refresh tokens are valid for 30 days. If your `grant_type` is "password" include the `username` and `password`, if however your `grant_type` is "refresh_token" the username/password are not required, instead set the `refresh_token`',
    successDescription: 'Authorized',
  })
  .input(
    v.union([
      v.intersect([
        v.object({
          password: v.pipe(v.string(), v.description('')),
          username: v.pipe(v.string(), v.description('')),
        }),
        v.object({
          client_id: v.pipe(v.string(), v.description('Id and secret provided by FDC')),
          client_secret: v.string(),
          grant_type: v.pipe(
            v.picklist(['password', 'refresh_token']),
            v.description("Indicates how you're authenticating your request"),
          ),
          scope: v.pipe(
            v.optional(v.literal('oms'), 'oms'),
            v.description('Currently limited to Order Management System'),
          ),
        }),
      ]),
      v.intersect([
        v.object({
          refresh_token: v.pipe(
            v.string(),
            v.description(
              'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            ),
          ),
        }),
        v.lazy(
          () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
        ),
      ]),
    ]),
  )
  .output(
    v.object({
      access_token: v.optional(v.string()),
      expires_in: v.optional(v.pipe(v.number(), v.integer())),
      refresh_token: v.optional(v.string()),
      token_type: v.optional(v.string(), 'Bearer'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
