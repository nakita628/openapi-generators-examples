import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApps: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
        isOwner: z.stringbool().exactOptional(),
      }),
    ),
  postApps: oc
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
    ),
  getAppsBySafeNameSafeName: oc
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
    ),
  getAppsTextSearch: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
        isOwned: z.stringbool().exactOptional(),
      }),
    ),
  getAppsVersions: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        developerId: z.string().exactOptional(),
      }),
    ),
  getAppsAppId: oc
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
    ),
  deleteAppsAppId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}',
      tags: ['apps : Find and modify apps'],
      summary: 'Removes app and all versions',
      description: '- This method is called on behalf of a developer.\n',
      successStatus: 204,
    })
    .input(z.object({ appId: z.string(), developerId: z.string() })),
  postAppsAppIdLive: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/live',
      tags: ['apps : Find and modify apps'],
      summary: 'Change the live app to another, previously approved version',
      description: '- This method is called on behalf of a developer.\n',
      successStatus: 201,
    })
    .input(z.object({ appId: z.string(), developerId: z.string(), version: z.string() })),
  postAppsAppIdPublish: oc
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
    ),
  getAppsAppIdVersionsVersion: oc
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
    ),
  postAppsAppIdVersionsVersion: oc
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
    ),
  deleteAppsAppIdVersionsVersion: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/versions/{version}',
      tags: ['apps : Find and modify apps'],
      summary: 'Removes AppVersion',
      description: '- This method is called on behalf of a developer.\n',
      successStatus: 204,
    })
    .input(z.object({ appId: z.string(), version: z.string(), developerId: z.string() })),
  patchAppsAppIdVersionsVersion: oc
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
    ),
  postAppsAppIdVersionsVersionStatus: oc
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
    ),
  postCustomGatewayPaymentOwnershipId: oc
    .route({
      method: 'POST',
      path: '/custom-gateway/payment/{ownershipId}',
      tags: ['custom-gateway : Process payments and refunds'],
      summary: 'Adds a payment for an app on behalf of a user',
      description:
        "- Results are returned for the market provided within the basic authentication credentials \n- Payments must be enabled and 'Custom' must be selected as the gateway in order to use this API endpoint\n",
      successStatus: 201,
    })
    .input(
      z.object({
        ownershipId: z.string(),
        amount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        feeAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        marketplaceAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        developerAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  postCustomGatewayRefundOwnershipId: oc
    .route({
      method: 'POST',
      path: '/custom-gateway/refund/{ownershipId}',
      tags: ['custom-gateway : Process payments and refunds'],
      summary: 'Fully or partially refund payment for an app on behalf of a user',
      description:
        "- Results are returned for the market provided within the basic authentication credentials\n- Payments must be enabled and 'Custom' must be selected as the gateway in order to use this API endpoint\n",
      successStatus: 201,
    })
    .input(
      z.object({
        ownershipId: z.string(),
        amount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        feeAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        marketplaceAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        developerAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  getDeveloperAccounts: oc
    .route({
      method: 'GET',
      path: '/developerAccounts',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Returns a paginated list of developerAccounts',
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getDeveloperAccountsDeveloperAccountId: oc
    .route({
      method: 'GET',
      path: '/developerAccounts/{developerAccountId}',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Returns a single developer account',
    })
    .input(z.object({ developerAccountId: z.string() })),
  postDeveloperAccountsDeveloperAccountId: oc
    .route({
      method: 'POST',
      path: '/developerAccounts/{developerAccountId}',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: "Updates the developer account or adds the developer account if it doesn't exist",
      successStatus: 201,
    })
    .input(
      z.object({
        developerAccountId: z.string(),
        developerId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  deleteDeveloperAccountsDeveloperAccountId: oc
    .route({
      method: 'DELETE',
      path: '/developerAccounts/{developerAccountId}',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Removes the developer account',
      successStatus: 204,
    })
    .input(z.object({ developerAccountId: z.string() })),
  patchDeveloperAccountsDeveloperAccountId: oc
    .route({
      method: 'PATCH',
      path: '/developerAccounts/{developerAccountId}',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Updates the developer account fields',
    })
    .input(
      z.object({
        developerAccountId: z.string(),
        developerId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  getDevelopers: oc
    .route({
      method: 'GET',
      path: '/developers',
      tags: ['developers : Find and modify developers'],
      summary: 'Returns a paginated list of developers',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getDevelopersDeveloperId: oc
    .route({
      method: 'GET',
      path: '/developers/{developerId}',
      tags: ['developers : Find and modify developers'],
      summary: 'Returns a single developer',
    })
    .input(z.object({ developerId: z.string() })),
  postDevelopersDeveloperId: oc
    .route({
      method: 'POST',
      path: '/developers/{developerId}',
      tags: ['developers : Find and modify developers'],
      summary: "Updates the developer record or adds the developer if it doesn't exist",
      successStatus: 201,
    })
    .input(
      z.object({
        developerId: z.string(),
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  deleteDevelopersDeveloperId: oc
    .route({
      method: 'DELETE',
      path: '/developers/{developerId}',
      tags: ['developers : Find and modify developers'],
      summary: 'Removes a single developer',
      successStatus: 204,
    })
    .input(z.object({ developerId: z.string() })),
  patchDevelopersDeveloperId: oc
    .route({
      method: 'PATCH',
      path: '/developers/{developerId}',
      tags: ['developers : Find and modify developers'],
      summary: 'Updates the developer fields',
    })
    .input(
      z.object({
        developerId: z.string(),
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{eventId}',
      tags: ['events : Find events'],
      summary: 'Returns an event',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
    })
    .input(z.object({ eventId: z.string() })),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      tags: ['files : Upload files '],
      summary: 'Returns a paginated list of files',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['files : Upload files '],
      summary: 'Uploads a file.',
      description:
        '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days. \n- This method is called on behalf of a developer.\n',
      successStatus: 201,
    })
    .input(
      z.object({ isPrivate: z.stringbool().exactOptional(), hash: z.string().exactOptional() }),
    ),
  getFilesByIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/files/byIdOrUrl',
      tags: ['files : Upload files '],
      summary: 'Get the details for a file.',
    })
    .input(z.object({ fileIdOrUrl: z.string() })),
  getFilesDownload: oc
    .route({
      method: 'GET',
      path: '/files/download',
      tags: ['files : Upload files '],
      summary:
        'A signed URL for downloading a private file can be returned by providing the fileId.',
    })
    .input(
      z.object({
        fileId: z.string(),
        validSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postFilesUrl: oc
    .route({
      method: 'POST',
      path: '/files/url',
      tags: ['files : Upload files '],
      summary: 'Uploads a file from a URL',
      description:
        '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days.\n- This method is called on behalf of a developer.\n',
      successStatus: 201,
    })
    .input(z.object({ url: z.string(), isPrivate: z.stringbool().exactOptional() })),
  getMarketsThis: oc.route({
    method: 'GET',
    path: '/markets/this',
    tags: ['markets : This marketplace'],
    summary: 'Returns the current marketplace',
  }),
  getOwnership: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postOwnershipInstall: oc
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
    ),
  postOwnershipUninstallOwnershipId: oc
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
    ),
  getOwnershipOwnershipId: oc
    .route({
      method: 'GET',
      path: '/ownership/{ownershipId}',
      tags: ['ownership : Find ownership'],
      summary: 'Returns an ownership record',
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
    })
    .input(z.object({ ownershipId: z.string() })),
  postOwnershipOwnershipId: oc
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
    ),
  patchOwnershipOwnershipId: oc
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
    ),
  getPermissionAppsAppId: oc
    .route({
      method: 'GET',
      path: '/permission/apps/{appId}',
      tags: ['permission : Add and remove permissions '],
      summary: "Returns permission that allows the app to access this user's data",
    })
    .input(z.object({ appId: z.string(), userId: z.string() })),
  postPermissionAppsAppId: oc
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
    ),
  deletePermissionAppsAppId: oc
    .route({
      method: 'DELETE',
      path: '/permission/apps/{appId}',
      tags: ['permission : Add and remove permissions '],
      summary: "Removes permission that allows the app to access this user's data",
      successStatus: 204,
    })
    .input(z.object({ appId: z.string(), userId: z.string() })),
  getReviews: oc
    .route({
      method: 'GET',
      path: '/reviews',
      tags: ['reviews : Find and modify reviews '],
      summary:
        'Find reviews for a particular App and marketplace. Results are automatically paginated when limit is set',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postReviews: oc
    .route({
      method: 'POST',
      path: '/reviews',
      tags: ['reviews : Find and modify reviews '],
      summary: 'Post a review from a User and returns the new post',
      description:
        '- Only authenticated users are able to post reviews\n- Returns the newly created review\n',
      successStatus: 201,
    })
    .input(
      z.object({
        appId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string(),
        rating: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        ),
        description: z.string(),
        type: z.string().exactOptional(),
        mustOwnApp: z.stringbool().exactOptional(),
        autoApprove: z.stringbool().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  getReviewsReviewId: oc
    .route({
      method: 'GET',
      path: '/reviews/{reviewId}',
      tags: ['reviews : Find and modify reviews '],
      summary: 'Find a Review within a particular App and marketplace',
    })
    .input(z.object({ reviewId: z.string() })),
  postReviewsReviewId: oc
    .route({
      method: 'POST',
      path: '/reviews/{reviewId}',
      tags: ['reviews : Find and modify reviews '],
      summary: 'Update a review from a User and returns the new post',
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      successStatus: 201,
    })
    .input(
      z.object({
        reviewId: z.string(),
        userId: z.string(),
        userAccountId: z.string(),
        headline: z.string(),
        rating: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        ),
        description: z.string(),
        customData: z.string().exactOptional(),
      }),
    ),
  deleteReviewsReviewId: oc
    .route({
      method: 'DELETE',
      path: '/reviews/{reviewId}',
      tags: ['reviews : Find and modify reviews '],
      summary: 'Remove a review',
      description: '- Only the review author is able to remove their review\n',
      successStatus: 204,
    })
    .input(
      z.object({
        reviewId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
      }),
    ),
  patchReviewsReviewId: oc
    .route({
      method: 'PATCH',
      path: '/reviews/{reviewId}',
      tags: ['reviews : Find and modify reviews '],
      summary: 'Update a review fields',
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
    })
    .input(
      z.object({
        reviewId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string().exactOptional(),
        rating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  postStatsIncrementField: oc
    .route({
      method: 'POST',
      path: '/stats/increment/{field}',
      tags: ['stats: Find marketplace statistics'],
      summary: 'Increments a statistics field',
      description: 'increment a statistics field',
      successStatus: 201,
    })
    .input(
      z.object({
        field: z.string(),
        appId: z.string(),
        userId: z.string().exactOptional(),
        value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
  getStatsSeriesPeriodFields: oc
    .route({
      method: 'GET',
      path: '/stats/series/{period}/{fields}',
      tags: ['stats: Find marketplace statistics'],
      summary: 'Return a timeseries for a particular field',
      description:
        'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
    })
    .input(
      z.object({
        period: z.enum(['day', 'month']),
        fields: z.string(),
        start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
  getStatsTotal: oc
    .route({
      method: 'GET',
      path: '/stats/total',
      tags: ['stats: Find marketplace statistics'],
      summary: 'Returns the total number of events for a particular field.',
    })
    .input(
      z.object({
        fields: z.string(),
        query: z.string().exactOptional(),
        start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
  getStripeGatewayDeveloperDeveloperIdAccounts: oc
    .route({
      method: 'GET',
      path: '/stripe-gateway/developer/{developerId}/accounts',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: 'Returns a developers connected Stripe accounts',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
    })
    .input(z.object({ developerId: z.string() })),
  postStripeGatewayDeveloperDeveloperIdAccounts: oc
    .route({
      method: 'POST',
      path: '/stripe-gateway/developer/{developerId}/accounts',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: 'Generate a temporary URL to allow a developer to connect their Stripe account',
      description:
        '- Results are returned for the market provided within the basic authentication credentials \n- The URL generated by this method is only valid for 48 hours.\n',
      successStatus: 201,
    })
    .input(z.object({ developerId: z.string(), redirectUrl: z.string() })),
  deleteStripeGatewayDeveloperDeveloperIdAccountsStripeId: oc
    .route({
      method: 'DELETE',
      path: '/stripe-gateway/developer/{developerId}/accounts/{stripeId}',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: "Disconnects a developer's Stripe account",
      description:
        '\n- Results are returned for the market provided within the basic authentication credentials\n',
      successStatus: 204,
    })
    .input(z.object({ developerId: z.string(), stripeId: z.string() })),
  getStripeGatewayUserUserIdCards: oc
    .route({
      method: 'GET',
      path: '/stripe-gateway/user/{userId}/cards',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: 'Returns credit cards for this user',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
    })
    .input(z.object({ userId: z.string() })),
  postStripeGatewayUserUserIdCards: oc
    .route({
      method: 'POST',
      path: '/stripe-gateway/user/{userId}/cards',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: 'Adds credit card for this user',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      successStatus: 201,
    })
    .input(
      z.object({
        userId: z.string(),
        token: z.string(),
        isDefault: z.stringbool().exactOptional(),
      }),
    ),
  postStripeGatewayUserUserIdCardsCardId: oc
    .route({
      method: 'POST',
      path: '/stripe-gateway/user/{userId}/cards/{cardId}',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: 'Updates a credit card for this user',
      description:
        '\n- Results are returned for the market provided within the basic authentication credentials\n',
      successStatus: 201,
    })
    .input(
      z.object({
        userId: z.string(),
        cardId: z.string(),
        isDefault: z.stringbool().exactOptional(),
        address_city: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        address_line1: z.string().exactOptional(),
        address_line2: z.string().exactOptional(),
        address_state: z.string().exactOptional(),
        address_zip: z.string().exactOptional(),
      }),
    ),
  deleteStripeGatewayUserUserIdCardsCardId: oc
    .route({
      method: 'DELETE',
      path: '/stripe-gateway/user/{userId}/cards/{cardId}',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: 'Removes a credit card for a user',
      successStatus: 204,
    })
    .input(z.object({ userId: z.string(), cardId: z.string() })),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['transactions : Find payments and refunds '],
      summary: 'Returns a paginated list of transactions',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getTransactionsTransactionId: oc
    .route({
      method: 'GET',
      path: '/transactions/{transactionId}',
      tags: ['transactions : Find payments and refunds '],
      summary: 'Returns a transaction',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
    })
    .input(z.object({ transactionId: z.string() })),
  postTransactionsTransactionId: oc
    .route({
      method: 'POST',
      path: '/transactions/{transactionId}',
      tags: ['transactions : Find payments and refunds '],
      summary: 'Updates a transaction',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      successStatus: 201,
    })
    .input(z.object({ transactionId: z.string(), customData: z.string().exactOptional() })),
  deleteTransactionsTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/transactions/{transactionId}',
      tags: ['transactions : Find payments and refunds '],
      summary: 'Deleted a transaction',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      successStatus: 204,
    })
    .input(z.object({ transactionId: z.string() })),
  getUserAccounts: oc
    .route({
      method: 'GET',
      path: '/userAccounts',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Returns a paginated list of userAccounts',
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getUserAccountsUserAccountId: oc
    .route({
      method: 'GET',
      path: '/userAccounts/{userAccountId}',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Returns a single user account',
    })
    .input(z.object({ userAccountId: z.string() })),
  postUserAccountsUserAccountId: oc
    .route({
      method: 'POST',
      path: '/userAccounts/{userAccountId}',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: "Updates the user account or adds the user account if it doesn't exist",
      successStatus: 201,
    })
    .input(
      z.object({
        userAccountId: z.string(),
        userId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  deleteUserAccountsUserAccountId: oc
    .route({
      method: 'DELETE',
      path: '/userAccounts/{userAccountId}',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Removes the user account',
      successStatus: 204,
    })
    .input(z.object({ userAccountId: z.string() })),
  patchUserAccountsUserAccountId: oc
    .route({
      method: 'PATCH',
      path: '/userAccounts/{userAccountId}',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Updates the user account fields',
    })
    .input(
      z.object({
        userAccountId: z.string(),
        userId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users : Find and modify users '],
      summary: 'Returns a paginated list of users',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}',
      tags: ['users : Find and modify users '],
      summary: 'Return a single user',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
    })
    .input(z.object({ userId: z.string() })),
  postUsersUserId: oc
    .route({
      method: 'POST',
      path: '/users/{userId}',
      tags: ['users : Find and modify users '],
      summary: "Updates a single user or adds the user if they don't exist",
      successStatus: 201,
    })
    .input(
      z.object({
        userId: z.string(),
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}',
      tags: ['users : Find and modify users '],
      summary: 'Removes a single user',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      successStatus: 204,
    })
    .input(z.object({ userId: z.string() })),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}',
      tags: ['users : Find and modify users '],
      summary: 'Updates user fields',
    })
    .input(
      z.object({
        userId: z.string(),
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
}
