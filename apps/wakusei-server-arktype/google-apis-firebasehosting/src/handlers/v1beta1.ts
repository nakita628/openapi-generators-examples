import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActingUserSchema,
  ChannelSchema,
  DomainProvisioningSchema,
  DomainRedirectSchema,
  DomainSchema,
  EmptySchema,
  ListChannelsResponseSchema,
  ListDomainsResponseSchema,
  ListReleasesResponseSchema,
  ListSitesResponseSchema,
  ListVersionFilesResponseSchema,
  ListVersionsResponseSchema,
  OperationSchema,
  PathFilterSchema,
  PopulateVersionFilesResponseSchema,
  ReleaseSchema,
  ServingConfigSchema,
  SiteSchema,
  VersionSchema,
} from '../components'

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['sites'],
    description:
      'Get the specified version that has been created for the specified site. This can include versions that were created for the default `live` channel or for any active preview channels for the specified site.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1beta1Name = os
  .route({
    method: 'PUT',
    path: '/v1beta1/{name}',
    tags: ['sites'],
    description:
      'Updates the specified domain mapping, creating the mapping as if it does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'domainName?': type('string').describe('Required. The domain name of the association.'),
      'domainRedirect?': DomainRedirectSchema,
      'provisioning?': DomainProvisioningSchema,
      'site?': type('string').describe('Required. The site name of the association.'),
      'status?': type(
        "'DOMAIN_STATUS_UNSPECIFIED' | 'DOMAIN_CHANGE_PENDING' | 'DOMAIN_ACTIVE' | 'DOMAIN_VERIFICATION_REQUIRED' | 'DOMAIN_VERIFICATION_LOST'",
      ).describe('Output only. Additional status of the domain association.'),
      'updateTime?': type('string').describe(
        'Output only. The time at which the domain was last updated.',
      ),
    }),
  )
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['sites'],
    description: 'Deletes the specified version.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/{name}',
    tags: ['sites'],
    description:
      ' Updates the specified metadata for the specified version. This method will fail with `FAILED_PRECONDITION` in the event of an invalid state transition. The supported [state](../sites.versions#versionstatus) transitions for a version are from `CREATED` to `FINALIZED`. Use [`DeleteVersion`](delete) to set the status of a version to `DELETED`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'config?': ServingConfigSchema,
      'createTime?': type('string').describe(
        'Output only. The time at which the version was created.',
      ),
      'createUser?': ActingUserSchema,
      'deleteTime?': type('string').describe(
        'Output only. The time at which the version was `DELETED`.',
      ),
      'deleteUser?': ActingUserSchema,
      'fileCount?': type('string').describe(
        'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
      ),
      'finalizeTime?': type('string').describe(
        'Output only. The time at which the version was `FINALIZED`.',
      ),
      'finalizeUser?': ActingUserSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'The labels used for extra metadata and/or filtering.',
      ),
      'status?': type(
        "'VERSION_STATUS_UNSPECIFIED' | 'CREATED' | 'FINALIZED' | 'DELETED' | 'ABANDONED' | 'EXPIRED' | 'CLONING'",
      ).describe(
        'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
      ),
      'versionBytes?': type('string').describe(
        'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
      ),
    }),
  )
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentChannels = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/channels',
    tags: ['sites'],
    description:
      'Lists the channels for the specified site. All sites have a default `live` channel.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentChannels = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/channels',
    tags: ['sites'],
    description: 'Creates a new channel in the specified site.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'channelId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time at which the channel was created.',
      ),
      'expireTime?': type('string').describe(
        "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Text labels used for extra metadata and/or filtering.',
      ),
      'name?': type('string').describe(
        'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
      ),
      'release?': ReleaseSchema,
      'retainedReleaseCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
      ),
      'ttl?': type('string').describe(
        'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The time at which the channel was last updated.',
      ),
      'url?': type('string').describe(
        "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
      ),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentDomains = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/domains',
    tags: ['sites'],
    description: 'Lists the domains for the specified site.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentDomains = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/domains',
    tags: ['sites'],
    description: 'Creates a domain mapping on the specified site.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'domainName?': type('string').describe('Required. The domain name of the association.'),
      'domainRedirect?': DomainRedirectSchema,
      'provisioning?': DomainProvisioningSchema,
      'site?': type('string').describe('Required. The site name of the association.'),
      'status?': type(
        "'DOMAIN_STATUS_UNSPECIFIED' | 'DOMAIN_CHANGE_PENDING' | 'DOMAIN_ACTIVE' | 'DOMAIN_VERIFICATION_REQUIRED' | 'DOMAIN_VERIFICATION_LOST'",
      ).describe('Output only. Additional status of the domain association.'),
      'updateTime?': type('string').describe(
        'Output only. The time at which the domain was last updated.',
      ),
    }),
  )
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentFiles = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/files',
    tags: ['sites'],
    description: 'Lists the remaining files to be uploaded for the specified version.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'status?': type("'STATUS_UNSPECIFIED' | 'EXPECTED' | 'ACTIVE'"),
    }),
  )
  .output(ListVersionFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentReleases = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/releases',
    tags: ['sites'],
    description:
      'Lists the releases that have been created for the specified site or channel. When used to list releases for a site, this list includes releases for both the default `live` channel and any active preview channels for the specified site.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListReleasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentReleases = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/releases',
    tags: ['sites'],
    description:
      'Creates a new release, which makes the content of the specified version actively display on the appropriate URL(s).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'versionName?': type('string'),
      'message?': type('string').describe(
        'The deploy description when the release was created. The value can be up to 512 characters.',
      ),
      'name?': type('string').describe(
        'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
      ),
      'releaseTime?': type('string').describe(
        'Output only. The time at which the version is set to be public.',
      ),
      'releaseUser?': ActingUserSchema,
      'type?': type("'TYPE_UNSPECIFIED' | 'DEPLOY' | 'ROLLBACK' | 'SITE_DISABLE'").describe(
        'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
      ),
      'version?': VersionSchema,
    }),
  )
  .output(ReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentSites = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/sites',
    tags: ['projects'],
    description: 'Lists each Hosting Site associated with the specified parent Firebase project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListSitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentSites = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/sites',
    tags: ['projects'],
    description:
      'Creates a new Hosting Site in the specified parent Firebase project. Note that Hosting sites can take several minutes to propagate through Firebase systems.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'siteId?': type('string'),
      'appId?': type('string').describe(
        'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
      ),
      'defaultUrl?': type('string').describe('Output only. The default URL for the Hosting site.'),
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. User-specified labels for the Hosting site.',
      ),
      'name?': type('string').describe(
        "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
      ),
      'type?': type("'TYPE_UNSPECIFIED' | 'DEFAULT_SITE' | 'USER_SITE'").describe(
        'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
      ),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentVersions = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/versions',
    tags: ['sites'],
    description:
      'Lists the versions that have been created for the specified site. This list includes versions for both the default `live` channel and any active preview channels for the specified site.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentVersions = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/versions',
    tags: ['sites'],
    description: 'Creates a new version for the specified site.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'sizeBytes?': type('string'),
      'versionId?': type('string'),
      'config?': ServingConfigSchema,
      'createTime?': type('string').describe(
        'Output only. The time at which the version was created.',
      ),
      'createUser?': ActingUserSchema,
      'deleteTime?': type('string').describe(
        'Output only. The time at which the version was `DELETED`.',
      ),
      'deleteUser?': ActingUserSchema,
      'fileCount?': type('string').describe(
        'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
      ),
      'finalizeTime?': type('string').describe(
        'Output only. The time at which the version was `FINALIZED`.',
      ),
      'finalizeUser?': ActingUserSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'The labels used for extra metadata and/or filtering.',
      ),
      'name?': type('string').describe(
        'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
      ),
      'status?': type(
        "'VERSION_STATUS_UNSPECIFIED' | 'CREATED' | 'FINALIZED' | 'DELETED' | 'ABANDONED' | 'EXPIRED' | 'CLONING'",
      ).describe(
        'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
      ),
      'versionBytes?': type('string').describe(
        'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
      ),
    }),
  )
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentVersionsClone = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/versions:clone',
    tags: ['sites'],
    description:
      'Creates a new version on the specified target site using the content of the specified version.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'exclude?': PathFilterSchema,
      'finalize?': type('boolean').describe(
        'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
      ),
      'include?': PathFilterSchema,
      'sourceVersion?': type('string').describe(
        'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentPopulateFiles = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}:populateFiles',
    tags: ['sites'],
    description: ' Adds content files to the specified version. Each file must be under 2 GB.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'files?': type({ '[string]': 'string' }).describe(
        'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
      ),
    }),
  )
  .output(PopulateVersionFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
