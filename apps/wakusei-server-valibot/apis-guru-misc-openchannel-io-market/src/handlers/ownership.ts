import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      appId: v.string(),
      userId: v.string(),
      modelId: v.optional(v.string()),
      model: v.optional(v.string()),
      customData: v.optional(v.string()),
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
    v.object({
      ownershipId: v.string(),
      userId: v.string(),
      cancelOwnership: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      customData: v.optional(v.string()),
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
  .input(v.object({ ownershipId: v.string() }))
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
    v.object({
      ownershipId: v.string(),
      customData: v.optional(v.string()),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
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
    v.object({
      ownershipId: v.string(),
      customData: v.optional(v.string()),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
