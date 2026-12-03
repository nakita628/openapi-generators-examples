import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, UserBaseSchema } from '../components'

const t = initTRPC.create()

export const jwtRouter = t.router({
  postJwtFetchApiKey: t.procedure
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
              v.description(
                'The API key that can be used to authenticate as the requested user.\n',
              ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
