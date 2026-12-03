import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const devListUsersRouter = t.router({
  getDevListUsers: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              direct_admins: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      email: v.pipe(
                        v.string(),
                        v.description('The email of the dev admin user.\n'),
                      ),
                      realm_url: v.pipe(
                        v.string(),
                        v.description("The URL of the dev admin user's organization.\n"),
                      ),
                    }),
                  ),
                ),
                v.description('A list of administrators in the development server.\n'),
              ),
              direct_users: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      email: v.pipe(v.string(), v.description('The email of the dev user.\n')),
                      realm_url: v.pipe(
                        v.string(),
                        v.description("The URL of the dev user's organization.\n"),
                      ),
                    }),
                  ),
                ),
                v.description('A list of non-admin users in the development server.\n'),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
