import { os } from '@orpc/server'
import * as v from 'valibot'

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
      userId: v.optional(v.string()),
      isOwner: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      developerId: v.string(),
      name: v.string(),
      type: v.optional(v.string()),
      model: v.optional(v.string()),
      customData: v.optional(v.string()),
      attributes: v.optional(v.string()),
      restrict: v.optional(v.string()),
      allow: v.optional(v.string()),
      access: v.optional(v.string()),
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
    v.object({
      safeName: v.string(),
      userId: v.optional(v.string()),
      trackViews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      query: v.optional(v.string()),
      text: v.string(),
      fields: v.string(),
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
      userId: v.optional(v.string()),
      isOwned: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
      developerId: v.optional(v.string()),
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
    v.object({
      appId: v.string(),
      userId: v.optional(v.string()),
      trackViews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ appId: v.string(), developerId: v.string() }))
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
  .input(v.object({ appId: v.string(), developerId: v.string(), version: v.string() }))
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
    v.object({
      appId: v.string(),
      developerId: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      autoApprove: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      appId: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      developerId: v.optional(v.string()),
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
    v.object({
      appId: v.string(),
      version: v.string(),
      developerId: v.string(),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      model: v.optional(v.string()),
      customData: v.optional(v.string()),
      attributes: v.optional(v.string()),
      restrict: v.optional(v.string()),
      allow: v.optional(v.string()),
      access: v.optional(v.string()),
      approvalRequired: v.optional(v.string()),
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
  .input(v.object({ appId: v.string(), version: v.string(), developerId: v.string() }))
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
    v.object({
      appId: v.string(),
      version: v.string(),
      developerId: v.string(),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      model: v.optional(v.string()),
      customData: v.optional(v.string()),
      attributes: v.optional(v.string()),
      restrict: v.optional(v.string()),
      allow: v.optional(v.string()),
      access: v.optional(v.string()),
      approvalRequired: v.optional(v.string()),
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
    v.object({
      appId: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      developerId: v.optional(v.string()),
      status: v.optional(v.picklist(['inReview', 'approved', 'suspended', 'rejected'])),
      modifiedBy: v.optional(
        v.optional(v.picklist(['developer', 'administrator']), 'administrator'),
      ),
      reason: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
