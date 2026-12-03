import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApps = os
  .route({
    method: 'GET',
    path: '/apps',
    tags: ['apps : Find and modify apps'],
    summary: 'Returns a paginated list of APPROVED or SUSPENDED apps',
    description:
      '- Results are paginated and the default is value is 1000 if no limit is provided\n- If no query is specified, returns all APPROVED or SUSPENDED apps within the marketplace\n',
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
      'userId?': type('string'),
      'isOwner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApps = os
  .route({
    method: 'POST',
    path: '/apps',
    tags: ['apps : Find and modify apps'],
    summary: 'Adds a new app for this developer',
    description:
      "- This method is called on behalf of a developer.\n- Price is required if the model is 'single' or 'recurring'\n- Returns the newly created app\n",
    successStatus: 201,
  })
  .input(
    type({
      developerId: type('string'),
      name: type('string'),
      'type?': type('string'),
      'model?': type('string'),
      'customData?': type('string'),
      'attributes?': type('string'),
      'restrict?': type('string'),
      'allow?': type('string'),
      'access?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsBySafeNameSafeName = os
  .route({
    method: 'GET',
    path: '/apps/bySafeName/{safeName}',
    tags: ['apps : Find and modify apps'],
    summary: 'Returns a single APPROVED or SUSPENDED app',
    description: "- A 'view' event is recorded when trackViews is set to true\n",
  })
  .input(
    type({
      safeName: type('string'),
      'userId?': type('string'),
      'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsTextSearch = os
  .route({
    method: 'GET',
    path: '/apps/textSearch',
    tags: ['apps : Find and modify apps'],
    summary: 'Searches through the text of fields to find APPROVED or SUSPENDED apps',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
  })
  .input(
    type({
      'query?': type('string'),
      text: type('string'),
      fields: type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'userId?': type('string'),
      'isOwned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsVersions = os
  .route({
    method: 'GET',
    path: '/apps/versions',
    tags: ['apps : Find and modify apps'],
    summary: 'Returns a paginated list of AppVersions',
    description:
      '- Results are paginated when limit is set, otherwise all results are returned\n- If no query is specified, returns all AppVersions within the marketplace\n- Only returns AppVersions owned by this developer\n',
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
      'developerId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppId = os
  .route({
    method: 'GET',
    path: '/apps/{appId}',
    tags: ['apps : Find and modify apps'],
    summary: 'Returns a single APPROVED or SUSPENDED app',
    description: "- A 'view' event is recorded when trackViews is set to true\n",
  })
  .input(
    type({
      appId: type('string'),
      'userId?': type('string'),
      'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppId = os
  .route({
    method: 'DELETE',
    path: '/apps/{appId}',
    tags: ['apps : Find and modify apps'],
    summary: 'Removes app and all versions',
    description: '- This method is called on behalf of a developer.\n',
    successStatus: 204,
  })
  .input(type({ appId: type('string'), developerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdLive = os
  .route({
    method: 'POST',
    path: '/apps/{appId}/live',
    tags: ['apps : Find and modify apps'],
    summary: 'Change the live app to another, previously approved version',
    description: '- This method is called on behalf of a developer.\n',
    successStatus: 201,
  })
  .input(type({ appId: type('string'), developerId: type('string'), version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdPublish = os
  .route({
    method: 'POST',
    path: '/apps/{appId}/publish',
    tags: ['apps : Find and modify apps'],
    summary: 'Publishes the current working version of the app to the marketplace',
    description:
      '- This method is called on behalf of a developer. \n- Only effects the current working version of the app.\n',
    successStatus: 202,
    successDescription: 'Accepted - Publishing succeeded but there are restrictions',
  })
  .input(
    type({
      appId: type('string'),
      developerId: type('string'),
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'autoApprove?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppIdVersionsVersion = os
  .route({
    method: 'GET',
    path: '/apps/{appId}/versions/{version}',
    tags: ['apps : Find and modify apps'],
    summary: 'Returns a single AppVersion',
    description: '- Only returns AppVersions owned by this developer\n',
  })
  .input(
    type({
      appId: type('string'),
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'developerId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdVersionsVersion = os
  .route({
    method: 'POST',
    path: '/apps/{appId}/versions/{version}',
    tags: ['apps : Find and modify apps'],
    summary: 'Updates the app or creates a new version',
    description:
      "- This method is called on behalf of a developer.\n- Price and is required if the model is 'single' or 'recurring'\n- Returns the newly updated app\n- This endpoint replaces the entire object to match the request (absolute update). In contrast, the PATCH version of this endpoint updates only the fields provided in the request (relative update).\n",
    successStatus: 201,
  })
  .input(
    type({
      appId: type('string'),
      version: type('string'),
      developerId: type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'model?': type('string'),
      'customData?': type('string'),
      'attributes?': type('string'),
      'restrict?': type('string'),
      'allow?': type('string'),
      'access?': type('string'),
      'approvalRequired?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppIdVersionsVersion = os
  .route({
    method: 'DELETE',
    path: '/apps/{appId}/versions/{version}',
    tags: ['apps : Find and modify apps'],
    summary: 'Removes AppVersion',
    description: '- This method is called on behalf of a developer.\n',
    successStatus: 204,
  })
  .input(type({ appId: type('string'), version: type('string'), developerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppsAppIdVersionsVersion = os
  .route({
    method: 'PATCH',
    path: '/apps/{appId}/versions/{version}',
    tags: ['apps : Find and modify apps'],
    summary: 'Updates the app fields or creates a new version',
    description:
      "- This method is called on behalf of a developer.\n- Price and is required if the model is 'single' or 'recurring'\n- Returns the newly updated app\n- This endpoint updates only the fields provided in the request (relative update). In contrast, the POST version of this method replaces the entire object to match the request (absolute update). \n",
  })
  .input(
    type({
      appId: type('string'),
      version: type('string'),
      developerId: type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'model?': type('string'),
      'customData?': type('string'),
      'attributes?': type('string'),
      'restrict?': type('string'),
      'allow?': type('string'),
      'access?': type('string'),
      'approvalRequired?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdVersionsVersionStatus = os
  .route({
    method: 'POST',
    path: '/apps/{appId}/versions/{version}/status',
    tags: ['apps : Find and modify apps'],
    summary: 'Allows a developer or administrator to change the status of apps',
    description:
      'Only certain status changes are allowed. For instance, a developer is only able to suspend and unsuspend their app (which must already be approved). See here for a state change diagram of allowed status changes for administrators: https://support.openchannel.io/documentation/api/#415-apps-status-change\n',
    successStatus: 201,
  })
  .input(
    type({
      appId: type('string'),
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'developerId?': type('string'),
      'status?': type("'inReview' | 'approved' | 'suspended' | 'rejected'"),
      'modifiedBy?': type("'developer' | 'administrator'"),
      'reason?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
