import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      appId: type('string'),
      userId: type('string'),
      'modelId?': type('string'),
      'model?': type('string'),
      'customData?': type('string'),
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
    type({
      ownershipId: type('string'),
      userId: type('string'),
      'cancelOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'customData?': type('string'),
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
  .input(type({ ownershipId: type('string') }))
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
    type({
      ownershipId: type('string'),
      'customData?': type('string'),
      'expires?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      ownershipId: type('string'),
      'customData?': type('string'),
      'expires?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
