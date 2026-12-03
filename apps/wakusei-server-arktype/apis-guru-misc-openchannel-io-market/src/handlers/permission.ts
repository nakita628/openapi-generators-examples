import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPermissionAppsAppId = os
  .route({
    method: 'GET',
    path: '/permission/apps/{appId}',
    tags: ['permission : Add and remove permissions '],
    summary: "Returns permission that allows the app to access this user's data",
  })
  .input(type({ appId: type('string'), userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionAppsAppId = os
  .route({
    method: 'POST',
    path: '/permission/apps/{appId}',
    tags: ['permission : Add and remove permissions '],
    summary: "Adds permission to allow the app to access this user's data",
    successStatus: 201,
  })
  .input(
    type({
      appId: type('string'),
      userId: type('string'),
      'date?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ip?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionAppsAppId = os
  .route({
    method: 'DELETE',
    path: '/permission/apps/{appId}',
    tags: ['permission : Add and remove permissions '],
    summary: "Removes permission that allows the app to access this user's data",
    successStatus: 204,
  })
  .input(type({ appId: type('string'), userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
