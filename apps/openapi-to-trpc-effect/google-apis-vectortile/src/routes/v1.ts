import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TerrainTileSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          altitudePrecisionCentimeters: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'clientInfo.apiClient': Schema.optionalKey(Schema.String),
          'clientInfo.applicationId': Schema.optionalKey(Schema.String),
          'clientInfo.applicationVersion': Schema.optionalKey(Schema.String),
          'clientInfo.deviceModel': Schema.optionalKey(Schema.String),
          'clientInfo.operatingSystem': Schema.optionalKey(Schema.String),
          'clientInfo.platform': Schema.optionalKey(
            Schema.Literals([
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
          'clientInfo.userId': Schema.optionalKey(Schema.String),
          maxElevationResolutionCells: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          minElevationResolutionCells: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          terrainFormats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['TERRAIN_FORMAT_UNKNOWN', 'FIRST_DERIVATIVE', 'SECOND_DERIVATIVE']),
            ),
          ),
          enableModeledVolumes: Schema.optionalKey(Schema.Boolean),
          enablePoliticalFeatures: Schema.optionalKey(Schema.Boolean),
          enablePrivateRoads: Schema.optionalKey(Schema.Boolean),
          enableUnclippedBuildings: Schema.optionalKey(Schema.Boolean),
          languageCode: Schema.optionalKey(Schema.String),
          regionCode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerrainTileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
