import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, UserBaseSchema } from '../components'

const t = initTRPC.create()

export const jwtRouter = t.router({
  postJwtFetchApiKey: t.procedure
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
                description:
                  'The API key that can be used to authenticate as the requested user.\n',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
