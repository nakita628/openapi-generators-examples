import { os } from '@orpc/server'
import * as z from 'zod'

export const getPermissionAppsAppId = os
  .route({
    method: 'GET',
    path: '/permission/apps/{appId}',
    tags: ['permission : Add and remove permissions '],
    summary: "Returns permission that allows the app to access this user's data",
  })
  .input(z.object({ appId: z.string(), userId: z.string() }))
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
    z.object({
      appId: z.string(),
      userId: z.string(),
      date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      ip: z.string().exactOptional(),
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
  .input(z.object({ appId: z.string(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
