import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TerrainTileSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        altitudePrecisionCentimeters: z.int().exactOptional(),
        'clientInfo.apiClient': z.string().exactOptional(),
        'clientInfo.applicationId': z.string().exactOptional(),
        'clientInfo.applicationVersion': z.string().exactOptional(),
        'clientInfo.deviceModel': z.string().exactOptional(),
        'clientInfo.operatingSystem': z.string().exactOptional(),
        'clientInfo.platform': z
          .enum([
            'PLATFORM_UNSPECIFIED',
            'EDITOR',
            'MAC_OS',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'IOS',
            'WEB_GL',
          ])
          .exactOptional(),
        'clientInfo.userId': z.string().exactOptional(),
        maxElevationResolutionCells: z.int().exactOptional(),
        minElevationResolutionCells: z.int().exactOptional(),
        terrainFormats: z
          .array(z.enum(['TERRAIN_FORMAT_UNKNOWN', 'FIRST_DERIVATIVE', 'SECOND_DERIVATIVE']))
          .exactOptional(),
        enableModeledVolumes: z.boolean().exactOptional(),
        enablePoliticalFeatures: z.boolean().exactOptional(),
        enablePrivateRoads: z.boolean().exactOptional(),
        enableUnclippedBuildings: z.boolean().exactOptional(),
        languageCode: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
      }),
    )
    .output(TerrainTileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
