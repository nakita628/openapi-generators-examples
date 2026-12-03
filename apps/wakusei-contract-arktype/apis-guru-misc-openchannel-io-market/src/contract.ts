import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        safeName: type('string'),
        'userId?': type('string'),
        'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        appId: type('string'),
        'userId?': type('string'),
        'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ appId: type('string'), developerId: type('string') })),
  postAppsAppIdLive: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/live',
      tags: ['apps : Find and modify apps'],
      summary: 'Change the live app to another, previously approved version',
      description: '- This method is called on behalf of a developer.\n',
      successStatus: 201,
    })
    .input(type({ appId: type('string'), developerId: type('string'), version: type('string') })),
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
      type({
        appId: type('string'),
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'developerId?': type('string'),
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
    .input(type({ appId: type('string'), version: type('string'), developerId: type('string') })),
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
      type({
        ownershipId: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'feeAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'marketplaceAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'developerAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customData?': type('string'),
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
      type({
        ownershipId: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'feeAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'marketplaceAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'developerAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customData?': type('string'),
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
    ),
  getDeveloperAccountsDeveloperAccountId: oc
    .route({
      method: 'GET',
      path: '/developerAccounts/{developerAccountId}',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Returns a single developer account',
    })
    .input(type({ developerAccountId: type('string') })),
  postDeveloperAccountsDeveloperAccountId: oc
    .route({
      method: 'POST',
      path: '/developerAccounts/{developerAccountId}',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: "Updates the developer account or adds the developer account if it doesn't exist",
      successStatus: 201,
    })
    .input(
      type({
        developerAccountId: type('string'),
        developerId: type('string'),
        'email?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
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
    .input(type({ developerAccountId: type('string') })),
  patchDeveloperAccountsDeveloperAccountId: oc
    .route({
      method: 'PATCH',
      path: '/developerAccounts/{developerAccountId}',
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Updates the developer account fields',
    })
    .input(
      type({
        developerAccountId: type('string'),
        developerId: type('string'),
        'email?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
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
    ),
  getDevelopersDeveloperId: oc
    .route({
      method: 'GET',
      path: '/developers/{developerId}',
      tags: ['developers : Find and modify developers'],
      summary: 'Returns a single developer',
    })
    .input(type({ developerId: type('string') })),
  postDevelopersDeveloperId: oc
    .route({
      method: 'POST',
      path: '/developers/{developerId}',
      tags: ['developers : Find and modify developers'],
      summary: "Updates the developer record or adds the developer if it doesn't exist",
      successStatus: 201,
    })
    .input(
      type({
        developerId: type('string'),
        'type?': type('string'),
        'email?': type('string'),
        'username?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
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
    .input(type({ developerId: type('string') })),
  patchDevelopersDeveloperId: oc
    .route({
      method: 'PATCH',
      path: '/developers/{developerId}',
      tags: ['developers : Find and modify developers'],
      summary: 'Updates the developer fields',
    })
    .input(
      type({
        developerId: type('string'),
        'type?': type('string'),
        'email?': type('string'),
        'username?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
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
    .input(type({ eventId: type('string') })),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      tags: ['files : Upload files '],
      summary: 'Returns a paginated list of files',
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
      type({
        'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hash?': type('string'),
      }),
    ),
  getFilesByIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/files/byIdOrUrl',
      tags: ['files : Upload files '],
      summary: 'Get the details for a file.',
    })
    .input(type({ fileIdOrUrl: type('string') })),
  getFilesDownload: oc
    .route({
      method: 'GET',
      path: '/files/download',
      tags: ['files : Upload files '],
      summary:
        'A signed URL for downloading a private file can be returned by providing the fileId.',
    })
    .input(
      type({
        fileId: type('string'),
        'validSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(
      type({
        url: type('string'),
        'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
      type({
        appId: type('string'),
        userId: type('string'),
        'modelId?': type('string'),
        'model?': type('string'),
        'customData?': type('string'),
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
      type({
        ownershipId: type('string'),
        userId: type('string'),
        'cancelOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'customData?': type('string'),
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
    .input(type({ ownershipId: type('string') })),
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
    ),
  getPermissionAppsAppId: oc
    .route({
      method: 'GET',
      path: '/permission/apps/{appId}',
      tags: ['permission : Add and remove permissions '],
      summary: "Returns permission that allows the app to access this user's data",
    })
    .input(type({ appId: type('string'), userId: type('string') })),
  postPermissionAppsAppId: oc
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
    ),
  deletePermissionAppsAppId: oc
    .route({
      method: 'DELETE',
      path: '/permission/apps/{appId}',
      tags: ['permission : Add and remove permissions '],
      summary: "Removes permission that allows the app to access this user's data",
      successStatus: 204,
    })
    .input(type({ appId: type('string'), userId: type('string') })),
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
      type({
        appId: type('string'),
        userId: type('string'),
        'userAccountId?': type('string'),
        headline: type('string'),
        rating: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        description: type('string'),
        'type?': type('string'),
        'mustOwnApp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'autoApprove?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'customData?': type('string'),
      }),
    ),
  getReviewsReviewId: oc
    .route({
      method: 'GET',
      path: '/reviews/{reviewId}',
      tags: ['reviews : Find and modify reviews '],
      summary: 'Find a Review within a particular App and marketplace',
    })
    .input(type({ reviewId: type('string') })),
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
      type({
        reviewId: type('string'),
        userId: type('string'),
        userAccountId: type('string'),
        headline: type('string'),
        rating: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        description: type('string'),
        'customData?': type('string'),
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
      type({ reviewId: type('string'), userId: type('string'), 'userAccountId?': type('string') }),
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
      type({
        reviewId: type('string'),
        userId: type('string'),
        'userAccountId?': type('string'),
        'headline?': type('string'),
        'rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'description?': type('string'),
        'customData?': type('string'),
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
      type({
        field: type('string'),
        appId: type('string'),
        'userId?': type('string'),
        'value?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      type({
        period: type("'day' | 'month'"),
        fields: type('string'),
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': type('string'),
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
      type({
        fields: type('string'),
        'query?': type('string'),
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    .input(type({ developerId: type('string') })),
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
    .input(type({ developerId: type('string'), redirectUrl: type('string') })),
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
    .input(type({ developerId: type('string'), stripeId: type('string') })),
  getStripeGatewayUserUserIdCards: oc
    .route({
      method: 'GET',
      path: '/stripe-gateway/user/{userId}/cards',
      tags: ['stripe-gateway : Process payments and refunds '],
      summary: 'Returns credit cards for this user',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
    })
    .input(type({ userId: type('string') })),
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
      type({
        userId: type('string'),
        token: type('string'),
        'isDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        userId: type('string'),
        cardId: type('string'),
        'isDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address_city?': type('string'),
        'address_country?': type('string'),
        'address_line1?': type('string'),
        'address_line2?': type('string'),
        'address_state?': type('string'),
        'address_zip?': type('string'),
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
    .input(type({ userId: type('string'), cardId: type('string') })),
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
    .input(type({ transactionId: type('string') })),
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
    .input(type({ transactionId: type('string'), 'customData?': type('string') })),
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
    .input(type({ transactionId: type('string') })),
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
    ),
  getUserAccountsUserAccountId: oc
    .route({
      method: 'GET',
      path: '/userAccounts/{userAccountId}',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Returns a single user account',
    })
    .input(type({ userAccountId: type('string') })),
  postUserAccountsUserAccountId: oc
    .route({
      method: 'POST',
      path: '/userAccounts/{userAccountId}',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: "Updates the user account or adds the user account if it doesn't exist",
      successStatus: 201,
    })
    .input(
      type({
        userAccountId: type('string'),
        userId: type('string'),
        'email?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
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
    .input(type({ userAccountId: type('string') })),
  patchUserAccountsUserAccountId: oc
    .route({
      method: 'PATCH',
      path: '/userAccounts/{userAccountId}',
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Updates the user account fields',
    })
    .input(
      type({
        userAccountId: type('string'),
        userId: type('string'),
        'email?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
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
    .input(type({ userId: type('string') })),
  postUsersUserId: oc
    .route({
      method: 'POST',
      path: '/users/{userId}',
      tags: ['users : Find and modify users '],
      summary: "Updates a single user or adds the user if they don't exist",
      successStatus: 201,
    })
    .input(
      type({
        userId: type('string'),
        'type?': type('string'),
        'email?': type('string'),
        'username?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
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
    .input(type({ userId: type('string') })),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}',
      tags: ['users : Find and modify users '],
      summary: 'Updates user fields',
    })
    .input(
      type({
        userId: type('string'),
        'type?': type('string'),
        'email?': type('string'),
        'username?': type('string'),
        'name?': type('string'),
        'customData?': type('string'),
      }),
    ),
}
