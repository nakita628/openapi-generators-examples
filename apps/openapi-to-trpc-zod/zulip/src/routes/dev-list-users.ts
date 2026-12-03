import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const devListUsersRouter = t.router({
  getDevListUsers: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            direct_admins: z
              .array(
                z.strictObject({
                  email: z
                    .string()
                    .meta({ description: 'The email of the dev admin user.\n' })
                    .exactOptional(),
                  realm_url: z
                    .string()
                    .meta({ description: "The URL of the dev admin user's organization.\n" })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'A list of administrators in the development server.\n' })
              .exactOptional(),
            direct_users: z
              .array(
                z.strictObject({
                  email: z
                    .string()
                    .meta({ description: 'The email of the dev user.\n' })
                    .exactOptional(),
                  realm_url: z
                    .string()
                    .meta({ description: "The URL of the dev user's organization.\n" })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'A list of non-admin users in the development server.\n' })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                direct_admins: [{ email: 'iago@zulip.com', realm_url: 'http://localhost:9991' }],
                direct_users: [{ email: 'hamlet@zulip.com', realm_url: 'http://localhost:9991' }],
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
