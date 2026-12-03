import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { TerrainTileSchema } from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['terraintiles'],
      description: 'Gets a terrain tile by its tile resource name.',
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
        'altitudePrecisionCentimeters?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'clientInfo.apiClient?': type('string'),
        'clientInfo.applicationId?': type('string'),
        'clientInfo.applicationVersion?': type('string'),
        'clientInfo.deviceModel?': type('string'),
        'clientInfo.operatingSystem?': type('string'),
        'clientInfo.platform?': type(
          "'PLATFORM_UNSPECIFIED' | 'EDITOR' | 'MAC_OS' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'IOS' | 'WEB_GL'",
        ),
        'clientInfo.userId?': type('string'),
        'maxElevationResolutionCells?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'minElevationResolutionCells?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'terrainFormats?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'TERRAIN_FORMAT_UNKNOWN' | 'FIRST_DERIVATIVE' | 'SECOND_DERIVATIVE'").array(),
        ),
        'enableModeledVolumes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enablePoliticalFeatures?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enablePrivateRoads?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableUnclippedBuildings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'languageCode?': type('string'),
        'regionCode?': type('string'),
      }),
    )
    .output(TerrainTileSchema),
}
