import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(VersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        domainName: v.optional(
          v.pipe(v.string(), v.description('Required. The domain name of the association.')),
        ),
        domainRedirect: v.optional(
          v.pipe(
            DomainRedirectSchema,
            v.description('If set, the domain should redirect with the provided parameters.'),
          ),
        ),
        provisioning: v.optional(
          v.pipe(
            DomainProvisioningSchema,
            v.description(
              'Output only. Information about the provisioning of certificates and the health of the DNS resolution for the domain.',
            ),
          ),
        ),
        site: v.optional(
          v.pipe(v.string(), v.description('Required. The site name of the association.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'DOMAIN_STATUS_UNSPECIFIED',
              'DOMAIN_CHANGE_PENDING',
              'DOMAIN_ACTIVE',
              'DOMAIN_VERIFICATION_REQUIRED',
              'DOMAIN_VERIFICATION_LOST',
            ]),
            v.description('Output only. Additional status of the domain association.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the domain was last updated.'),
          ),
        ),
      }),
    )
    .output(DomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        config: v.optional(
          v.pipe(
            ServingConfigSchema,
            v.description(
              'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the version was created.'),
          ),
        ),
        createUser: v.optional(
          v.pipe(
            ActingUserSchema,
            v.description('Output only. Identifies the user who created the version.'),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the version was `DELETED`.'),
          ),
        ),
        deleteUser: v.optional(
          v.pipe(
            ActingUserSchema,
            v.description('Output only. Identifies the user who `DELETED` the version.'),
          ),
        ),
        fileCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
            ),
          ),
        ),
        finalizeTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the version was `FINALIZED`.'),
          ),
        ),
        finalizeUser: v.optional(
          v.pipe(
            ActingUserSchema,
            v.description('Output only. Identifies the user who `FINALIZED` the version.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The labels used for extra metadata and/or filtering.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'VERSION_STATUS_UNSPECIFIED',
              'CREATED',
              'FINALIZED',
              'DELETED',
              'ABANDONED',
              'EXPIRED',
              'CLONING',
            ]),
            v.description(
              'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
            ),
          ),
        ),
        versionBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
            ),
          ),
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        channelId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the channel was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Text labels used for extra metadata and/or filtering.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
            ),
          ),
        ),
        release: v.optional(
          v.pipe(
            ReleaseSchema,
            v.description('Output only. The current release for the channel, if any.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        retainedReleaseCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
            ),
          ),
        ),
        ttl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the channel was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDomains: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDomainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentDomains: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        domainName: v.optional(
          v.pipe(v.string(), v.description('Required. The domain name of the association.')),
        ),
        domainRedirect: v.optional(
          v.pipe(
            DomainRedirectSchema,
            v.description('If set, the domain should redirect with the provided parameters.'),
          ),
        ),
        provisioning: v.optional(
          v.pipe(
            DomainProvisioningSchema,
            v.description(
              'Output only. Information about the provisioning of certificates and the health of the DNS resolution for the domain.',
            ),
          ),
        ),
        site: v.optional(
          v.pipe(v.string(), v.description('Required. The site name of the association.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'DOMAIN_STATUS_UNSPECIFIED',
              'DOMAIN_CHANGE_PENDING',
              'DOMAIN_ACTIVE',
              'DOMAIN_VERIFICATION_REQUIRED',
              'DOMAIN_VERIFICATION_LOST',
            ]),
            v.description('Output only. Additional status of the domain association.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the domain was last updated.'),
          ),
        ),
      }),
    )
    .output(DomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentFiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        status: v.optional(v.picklist(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE'])),
      }),
    )
    .output(ListVersionFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentReleases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListReleasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentReleases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        versionName: v.optional(v.string()),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The deploy description when the release was created. The value can be up to 512 characters.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
            ),
          ),
        ),
        releaseTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the version is set to be public.'),
          ),
        ),
        releaseUser: v.optional(
          v.pipe(
            ActingUserSchema,
            v.description('Output only. Identifies the user who created the release.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'DEPLOY', 'ROLLBACK', 'SITE_DISABLE']),
            v.description(
              'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            VersionSchema,
            v.description('Output only. The configuration and content that was released.'),
          ),
        ),
      }),
    )
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentSites: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentSites: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        siteId: v.optional(v.string()),
        appId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
            ),
          ),
        ),
        defaultUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The default URL for the Hosting site.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User-specified labels for the Hosting site.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'DEFAULT_SITE', 'USER_SITE']),
            v.description(
              'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentVersions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentVersions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        sizeBytes: v.optional(v.string()),
        versionId: v.optional(v.string()),
        config: v.optional(
          v.pipe(
            ServingConfigSchema,
            v.description(
              'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the version was created.'),
          ),
        ),
        createUser: v.optional(
          v.pipe(
            ActingUserSchema,
            v.description('Output only. Identifies the user who created the version.'),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the version was `DELETED`.'),
          ),
        ),
        deleteUser: v.optional(
          v.pipe(
            ActingUserSchema,
            v.description('Output only. Identifies the user who `DELETED` the version.'),
          ),
        ),
        fileCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
            ),
          ),
        ),
        finalizeTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the version was `FINALIZED`.'),
          ),
        ),
        finalizeUser: v.optional(
          v.pipe(
            ActingUserSchema,
            v.description('Output only. Identifies the user who `FINALIZED` the version.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The labels used for extra metadata and/or filtering.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'VERSION_STATUS_UNSPECIFIED',
              'CREATED',
              'FINALIZED',
              'DELETED',
              'ABANDONED',
              'EXPIRED',
              'CLONING',
            ]),
            v.description(
              'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
            ),
          ),
        ),
        versionBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
            ),
          ),
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentVersionsClone: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        exclude: v.optional(
          v.pipe(
            PathFilterSchema,
            v.description(
              'If provided, only paths that do not match any of the RegEx values in this list will be included in the new version.',
            ),
          ),
        ),
        finalize: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
            ),
          ),
        ),
        include: v.optional(
          v.pipe(
            PathFilterSchema,
            v.description(
              'If provided, only paths that match one or more RegEx values in this list will be included in the new version.',
            ),
          ),
        ),
        sourceVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentPopulateFiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        files: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
            ),
          ),
        ),
      }),
    )
    .output(PopulateVersionFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
