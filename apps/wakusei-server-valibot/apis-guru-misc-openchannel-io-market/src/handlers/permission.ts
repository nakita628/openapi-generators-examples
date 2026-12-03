import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPermissionAppsAppId = os
  .route({
    method: 'GET',
    path: '/permission/apps/{appId}',
    tags: ['permission : Add and remove permissions '],
    summary: "Returns permission that allows the app to access this user's data",
  })
  .input(v.object({ appId: v.string(), userId: v.string() }))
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
    v.object({
      appId: v.string(),
      userId: v.string(),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ip: v.optional(v.string()),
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
  .input(v.object({ appId: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
