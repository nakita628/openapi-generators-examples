import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['sites'],
      description:
        'Get the specified version that has been created for the specified site. This can include versions that were created for the default `live` channel or for any active preview channels for the specified site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(VersionSchema),
  putV1beta1Name: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/{name}',
      tags: ['sites'],
      description:
        'Updates the specified domain mapping, creating the mapping as if it does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        domainName: z
          .string()
          .meta({ description: 'Required. The domain name of the association.' })
          .exactOptional(),
        domainRedirect: DomainRedirectSchema.exactOptional(),
        provisioning: DomainProvisioningSchema.exactOptional(),
        site: z
          .string()
          .meta({ description: 'Required. The site name of the association.' })
          .exactOptional(),
        status: z
          .enum([
            'DOMAIN_STATUS_UNSPECIFIED',
            'DOMAIN_CHANGE_PENDING',
            'DOMAIN_ACTIVE',
            'DOMAIN_VERIFICATION_REQUIRED',
            'DOMAIN_VERIFICATION_LOST',
          ])
          .meta({ description: 'Output only. Additional status of the domain association.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time at which the domain was last updated.' })
          .exactOptional(),
      }),
    )
    .output(DomainSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['sites'],
      description: 'Deletes the specified version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['sites'],
      description:
        ' Updates the specified metadata for the specified version. This method will fail with `FAILED_PRECONDITION` in the event of an invalid state transition. The supported [state](../sites.versions#versionstatus) transitions for a version are from `CREATED` to `FINALIZED`. Use [`DeleteVersion`](delete) to set the status of a version to `DELETED`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        config: ServingConfigSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time at which the version was created.' })
          .exactOptional(),
        createUser: ActingUserSchema.exactOptional(),
        deleteTime: z
          .string()
          .meta({ description: 'Output only. The time at which the version was `DELETED`.' })
          .exactOptional(),
        deleteUser: ActingUserSchema.exactOptional(),
        fileCount: z
          .string()
          .meta({
            description:
              'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
          })
          .exactOptional(),
        finalizeTime: z
          .string()
          .meta({ description: 'Output only. The time at which the version was `FINALIZED`.' })
          .exactOptional(),
        finalizeUser: ActingUserSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'The labels used for extra metadata and/or filtering.' })
          .exactOptional(),
        status: z
          .enum([
            'VERSION_STATUS_UNSPECIFIED',
            'CREATED',
            'FINALIZED',
            'DELETED',
            'ABANDONED',
            'EXPIRED',
            'CLONING',
          ])
          .meta({
            description:
              'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
          })
          .exactOptional(),
        versionBytes: z
          .string()
          .meta({
            description:
              'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
          })
          .exactOptional(),
      }),
    )
    .output(VersionSchema),
  getV1beta1ParentChannels: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/channels',
      tags: ['sites'],
      description:
        'Lists the channels for the specified site. All sites have a default `live` channel.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema),
  postV1beta1ParentChannels: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/channels',
      tags: ['sites'],
      description: 'Creates a new channel in the specified site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        channelId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which the channel was created.',
            readOnly: true,
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Text labels used for extra metadata and/or filtering.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
          })
          .exactOptional(),
        release: ReleaseSchema.exactOptional(),
        retainedReleaseCount: z
          .int32()
          .meta({
            description:
              'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
          })
          .exactOptional(),
        ttl: z
          .string()
          .meta({
            description:
              'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time at which the channel was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema),
  getV1beta1ParentDomains: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/domains',
      tags: ['sites'],
      description: 'Lists the domains for the specified site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDomainsResponseSchema),
  postV1beta1ParentDomains: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/domains',
      tags: ['sites'],
      description: 'Creates a domain mapping on the specified site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        domainName: z
          .string()
          .meta({ description: 'Required. The domain name of the association.' })
          .exactOptional(),
        domainRedirect: DomainRedirectSchema.exactOptional(),
        provisioning: DomainProvisioningSchema.exactOptional(),
        site: z
          .string()
          .meta({ description: 'Required. The site name of the association.' })
          .exactOptional(),
        status: z
          .enum([
            'DOMAIN_STATUS_UNSPECIFIED',
            'DOMAIN_CHANGE_PENDING',
            'DOMAIN_ACTIVE',
            'DOMAIN_VERIFICATION_REQUIRED',
            'DOMAIN_VERIFICATION_LOST',
          ])
          .meta({ description: 'Output only. Additional status of the domain association.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time at which the domain was last updated.' })
          .exactOptional(),
      }),
    )
    .output(DomainSchema),
  getV1beta1ParentFiles: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/files',
      tags: ['sites'],
      description: 'Lists the remaining files to be uploaded for the specified version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z.enum(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE']).exactOptional(),
      }),
    )
    .output(ListVersionFilesResponseSchema),
  getV1beta1ParentReleases: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/releases',
      tags: ['sites'],
      description:
        'Lists the releases that have been created for the specified site or channel. When used to list releases for a site, this list includes releases for both the default `live` channel and any active preview channels for the specified site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListReleasesResponseSchema),
  postV1beta1ParentReleases: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/releases',
      tags: ['sites'],
      description:
        'Creates a new release, which makes the content of the specified version actively display on the appropriate URL(s).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        versionName: z.string().exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'The deploy description when the release was created. The value can be up to 512 characters.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
          })
          .exactOptional(),
        releaseTime: z
          .string()
          .meta({ description: 'Output only. The time at which the version is set to be public.' })
          .exactOptional(),
        releaseUser: ActingUserSchema.exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'DEPLOY', 'ROLLBACK', 'SITE_DISABLE'])
          .meta({
            description:
              'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
          })
          .exactOptional(),
        version: VersionSchema.exactOptional(),
      }),
    )
    .output(ReleaseSchema),
  getV1beta1ParentSites: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/sites',
      tags: ['projects'],
      description: 'Lists each Hosting Site associated with the specified parent Firebase project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSitesResponseSchema),
  postV1beta1ParentSites: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/sites',
      tags: ['projects'],
      description:
        'Creates a new Hosting Site in the specified parent Firebase project. Note that Hosting sites can take several minutes to propagate through Firebase systems.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        siteId: z.string().exactOptional(),
        appId: z
          .string()
          .meta({
            description:
              'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
          })
          .exactOptional(),
        defaultUrl: z
          .string()
          .meta({
            description: 'Output only. The default URL for the Hosting site.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User-specified labels for the Hosting site.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'DEFAULT_SITE', 'USER_SITE'])
          .meta({
            description:
              'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(SiteSchema),
  getV1beta1ParentVersions: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/versions',
      tags: ['sites'],
      description:
        'Lists the versions that have been created for the specified site. This list includes versions for both the default `live` channel and any active preview channels for the specified site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVersionsResponseSchema),
  postV1beta1ParentVersions: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/versions',
      tags: ['sites'],
      description: 'Creates a new version for the specified site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        sizeBytes: z.string().exactOptional(),
        versionId: z.string().exactOptional(),
        config: ServingConfigSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time at which the version was created.' })
          .exactOptional(),
        createUser: ActingUserSchema.exactOptional(),
        deleteTime: z
          .string()
          .meta({ description: 'Output only. The time at which the version was `DELETED`.' })
          .exactOptional(),
        deleteUser: ActingUserSchema.exactOptional(),
        fileCount: z
          .string()
          .meta({
            description:
              'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
          })
          .exactOptional(),
        finalizeTime: z
          .string()
          .meta({ description: 'Output only. The time at which the version was `FINALIZED`.' })
          .exactOptional(),
        finalizeUser: ActingUserSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'The labels used for extra metadata and/or filtering.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
          })
          .exactOptional(),
        status: z
          .enum([
            'VERSION_STATUS_UNSPECIFIED',
            'CREATED',
            'FINALIZED',
            'DELETED',
            'ABANDONED',
            'EXPIRED',
            'CLONING',
          ])
          .meta({
            description:
              'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
          })
          .exactOptional(),
        versionBytes: z
          .string()
          .meta({
            description:
              'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
          })
          .exactOptional(),
      }),
    )
    .output(VersionSchema),
  postV1beta1ParentVersionsClone: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/versions:clone',
      tags: ['sites'],
      description:
        'Creates a new version on the specified target site using the content of the specified version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        exclude: PathFilterSchema.exactOptional(),
        finalize: z
          .boolean()
          .meta({
            description:
              'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
          })
          .exactOptional(),
        include: PathFilterSchema.exactOptional(),
        sourceVersion: z
          .string()
          .meta({
            description:
              'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1beta1ParentPopulateFiles: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}:populateFiles',
      tags: ['sites'],
      description: ' Adds content files to the specified version. Each file must be under 2 GB.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        files: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
          })
          .exactOptional(),
      }),
    )
    .output(PopulateVersionFilesResponseSchema),
}
