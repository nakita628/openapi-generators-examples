import { os } from '@orpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

export const getDevListUsers = os
  .route({
    method: 'GET',
    path: '/dev_list_users',
    tags: ['authentication'],
    summary: 'List users (development only)',
    description:
      'Get a list of all, non-bot users in a [Zulip development\nserver](https://zulip.readthedocs.io/en/latest/development/overview.html).\nThis endpoint is used by mobile developers to fetch users for the\ndevelopment login flow.\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
    successDescription: 'Success.',
  })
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
                    email: v.pipe(v.string(), v.description('The email of the dev admin user.\n')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
