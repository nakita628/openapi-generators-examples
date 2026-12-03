import { os } from '@orpc/server'
import * as z from 'zod'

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
      userId: z.string().exactOptional(),
      isOwner: z.stringbool().exactOptional(),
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
    z.object({
      developerId: z.string(),
      name: z.string(),
      type: z.string().exactOptional(),
      model: z.string().exactOptional(),
      customData: z.string().exactOptional(),
      attributes: z.string().exactOptional(),
      restrict: z.string().exactOptional(),
      allow: z.string().exactOptional(),
      access: z.string().exactOptional(),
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
    z.object({
      safeName: z.string(),
      userId: z.string().exactOptional(),
      trackViews: z.stringbool().exactOptional(),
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
    z.object({
      query: z.string().exactOptional(),
      text: z.string(),
      fields: z.string(),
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
      userId: z.string().exactOptional(),
      isOwned: z.stringbool().exactOptional(),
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
      developerId: z.string().exactOptional(),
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
    z.object({
      appId: z.string(),
      userId: z.string().exactOptional(),
      trackViews: z.stringbool().exactOptional(),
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
  .input(z.object({ appId: z.string(), developerId: z.string() }))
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
  .input(z.object({ appId: z.string(), developerId: z.string(), version: z.string() }))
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
    z.object({
      appId: z.string(),
      developerId: z.string(),
      version: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      autoApprove: z.stringbool().exactOptional(),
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
    z.object({
      appId: z.string(),
      version: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      developerId: z.string().exactOptional(),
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
    z.object({
      appId: z.string(),
      version: z.string(),
      developerId: z.string(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      model: z.string().exactOptional(),
      customData: z.string().exactOptional(),
      attributes: z.string().exactOptional(),
      restrict: z.string().exactOptional(),
      allow: z.string().exactOptional(),
      access: z.string().exactOptional(),
      approvalRequired: z.string().exactOptional(),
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
  .input(z.object({ appId: z.string(), version: z.string(), developerId: z.string() }))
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
    z.object({
      appId: z.string(),
      version: z.string(),
      developerId: z.string(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      model: z.string().exactOptional(),
      customData: z.string().exactOptional(),
      attributes: z.string().exactOptional(),
      restrict: z.string().exactOptional(),
      allow: z.string().exactOptional(),
      access: z.string().exactOptional(),
      approvalRequired: z.string().exactOptional(),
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
    z.object({
      appId: z.string(),
      version: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      developerId: z.string().exactOptional(),
      status: z.enum(['inReview', 'approved', 'suspended', 'rejected']).exactOptional(),
      modifiedBy: z.enum(['developer', 'administrator']).default('administrator').exactOptional(),
      reason: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
