import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChangeListSchema, ChannelSchema, StartPageTokenSchema } from '../components'

const t = initTRPC.create()

export const changesRouter = t.router({
  getChanges: t.procedure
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
        pageToken: v.string(),
        driveId: v.optional(v.string()),
        includeCorpusRemovals: v.optional(v.boolean()),
        includeItemsFromAllDrives: v.optional(v.boolean()),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        includeRemoved: v.optional(v.boolean()),
        includeTeamDriveItems: v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        restrictToMyDrive: v.optional(v.boolean()),
        spaces: v.optional(v.string()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        teamDriveId: v.optional(v.string()),
      }),
    )
    .output(ChangeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChangesStartPageToken: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          driveId: v.string(),
          supportsAllDrives: v.boolean(),
          supportsTeamDrives: v.boolean(),
          teamDriveId: v.string(),
        }),
      ),
    )
    .output(StartPageTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangesWatch: t.procedure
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
        pageToken: v.string(),
        driveId: v.optional(v.string()),
        includeCorpusRemovals: v.optional(v.boolean()),
        includeItemsFromAllDrives: v.optional(v.boolean()),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        includeRemoved: v.optional(v.boolean()),
        includeTeamDriveItems: v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        restrictToMyDrive: v.optional(v.boolean()),
        spaces: v.optional(v.string()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        teamDriveId: v.optional(v.string()),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Additional parameters controlling delivery channel behavior. Optional.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
            ),
          ),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
