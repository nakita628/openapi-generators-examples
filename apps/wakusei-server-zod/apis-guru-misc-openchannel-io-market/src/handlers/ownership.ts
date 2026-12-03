import { os } from '@orpc/server'
import * as z from 'zod'

export const getOwnership = os
  .route({
    method: 'GET',
    path: '/ownership',
    tags: ['ownership : Find ownership'],
    summary: 'Returns a paginated list of app licenses',
    description:
      ' - Results are returned for the market provided within the basic authentication credentials ',
  })
  .input(
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOwnershipInstall = os
  .route({
    method: 'POST',
    path: '/ownership/install',
    tags: ['ownership : Find ownership'],
    summary: 'Aquires an app license for a user (installs app)',
    description:
      ' - This method is called on behalf of a user - This method requires either a modelId from the app or a custom model - User data and statistics are recorded when this method is called ',
    successStatus: 201,
  })
  .input(
    z.object({
      appId: z.string(),
      userId: z.string(),
      modelId: z.string().exactOptional(),
      model: z.string().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOwnershipUninstallOwnershipId = os
  .route({
    method: 'POST',
    path: '/ownership/uninstall/{ownershipId}',
    tags: ['ownership : Find ownership'],
    summary: 'Uninstalls a license for a particular user and app (uninstalls app)',
    description:
      ' - This method is called on behalf of a user - User data and statistics are recorded when this method is called ',
    successStatus: 201,
  })
  .input(
    z.object({
      ownershipId: z.string(),
      userId: z.string(),
      cancelOwnership: z.stringbool().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnershipOwnershipId = os
  .route({
    method: 'GET',
    path: '/ownership/{ownershipId}',
    tags: ['ownership : Find ownership'],
    summary: 'Returns an ownership record',
    description:
      ' - Results are returned for the market provided within the basic authentication credentials ',
  })
  .input(z.object({ ownershipId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOwnershipOwnershipId = os
  .route({
    method: 'POST',
    path: '/ownership/{ownershipId}',
    tags: ['ownership : Find ownership'],
    summary: 'Updates an ownership record',
    description:
      ' - Results are returned for the market provided within the basic authentication credentials ',
    successStatus: 201,
  })
  .input(
    z.object({
      ownershipId: z.string(),
      customData: z.string().exactOptional(),
      expires: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOwnershipOwnershipId = os
  .route({
    method: 'PATCH',
    path: '/ownership/{ownershipId}',
    tags: ['ownership : Find ownership'],
    summary: 'Updates ownership fields',
    description:
      ' - Results are returned for the market provided within the basic authentication credentials ',
  })
  .input(
    z.object({
      ownershipId: z.string(),
      customData: z.string().exactOptional(),
      expires: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
