import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TerrainTileSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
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
        altitudePrecisionCentimeters: v.optional(v.pipe(v.number(), v.integer())),
        'clientInfo.apiClient': v.optional(v.string()),
        'clientInfo.applicationId': v.optional(v.string()),
        'clientInfo.applicationVersion': v.optional(v.string()),
        'clientInfo.deviceModel': v.optional(v.string()),
        'clientInfo.operatingSystem': v.optional(v.string()),
        'clientInfo.platform': v.optional(
          v.picklist([
            'PLATFORM_UNSPECIFIED',
            'EDITOR',
            'MAC_OS',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'IOS',
            'WEB_GL',
          ]),
        ),
        'clientInfo.userId': v.optional(v.string()),
        maxElevationResolutionCells: v.optional(v.pipe(v.number(), v.integer())),
        minElevationResolutionCells: v.optional(v.pipe(v.number(), v.integer())),
        terrainFormats: v.optional(
          v.array(v.picklist(['TERRAIN_FORMAT_UNKNOWN', 'FIRST_DERIVATIVE', 'SECOND_DERIVATIVE'])),
        ),
        enableModeledVolumes: v.optional(v.boolean()),
        enablePoliticalFeatures: v.optional(v.boolean()),
        enablePrivateRoads: v.optional(v.boolean()),
        enableUnclippedBuildings: v.optional(v.boolean()),
        languageCode: v.optional(v.string()),
        regionCode: v.optional(v.string()),
      }),
    )
    .output(TerrainTileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
