import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { SearchSchema } from './components'

export const contract = {
  getCustomsearchV1: oc
    .route({
      method: 'GET',
      path: '/customsearch/v1',
      tags: ['cse'],
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results.',
      successDescription: 'Successful response',
    })
    .input(
      type({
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
        'c2coff?': type('string'),
        'cr?': type('string'),
        'cx?': type('string'),
        'dateRestrict?': type('string'),
        'exactTerms?': type('string'),
        'excludeTerms?': type('string'),
        'fileType?': type('string'),
        'filter?': type('string'),
        'gl?': type('string'),
        'googlehost?': type('string'),
        'highRange?': type('string'),
        'hl?': type('string'),
        'hq?': type('string'),
        'imgColorType?': type("'imgColorTypeUndefined' | 'mono' | 'gray' | 'color' | 'trans'"),
        'imgDominantColor?': type(
          "'imgDominantColorUndefined' | 'black' | 'blue' | 'brown' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'white' | 'yellow'",
        ),
        'imgSize?': type(
          "'imgSizeUndefined' | 'HUGE' | 'ICON' | 'LARGE' | 'MEDIUM' | 'SMALL' | 'XLARGE' | 'XXLARGE'",
        ),
        'imgType?': type(
          "'imgTypeUndefined' | 'clipart' | 'face' | 'lineart' | 'stock' | 'photo' | 'animated'",
        ),
        'linkSite?': type('string'),
        'lowRange?': type('string'),
        'lr?': type('string'),
        'num?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orTerms?': type('string'),
        'q?': type('string'),
        'relatedSite?': type('string'),
        'rights?': type('string'),
        'safe?': type("'safeUndefined' | 'active' | 'high' | 'medium' | 'off'"),
        'searchType?': type("'searchTypeUndefined' | 'image'"),
        'siteSearch?': type('string'),
        'siteSearchFilter?': type("'siteSearchFilterUndefined' | 'e' | 'i'"),
        'sort?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SearchSchema),
  getCustomsearchV1Siterestrict: oc
    .route({
      method: 'GET',
      path: '/customsearch/v1/siterestrict',
      tags: ['cse'],
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results. Uses a small set of url patterns.',
      successDescription: 'Successful response',
    })
    .input(
      type({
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
        'c2coff?': type('string'),
        'cr?': type('string'),
        'cx?': type('string'),
        'dateRestrict?': type('string'),
        'exactTerms?': type('string'),
        'excludeTerms?': type('string'),
        'fileType?': type('string'),
        'filter?': type('string'),
        'gl?': type('string'),
        'googlehost?': type('string'),
        'highRange?': type('string'),
        'hl?': type('string'),
        'hq?': type('string'),
        'imgColorType?': type("'imgColorTypeUndefined' | 'mono' | 'gray' | 'color' | 'trans'"),
        'imgDominantColor?': type(
          "'imgDominantColorUndefined' | 'black' | 'blue' | 'brown' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'white' | 'yellow'",
        ),
        'imgSize?': type(
          "'imgSizeUndefined' | 'HUGE' | 'ICON' | 'LARGE' | 'MEDIUM' | 'SMALL' | 'XLARGE' | 'XXLARGE'",
        ),
        'imgType?': type(
          "'imgTypeUndefined' | 'clipart' | 'face' | 'lineart' | 'stock' | 'photo' | 'animated'",
        ),
        'linkSite?': type('string'),
        'lowRange?': type('string'),
        'lr?': type('string'),
        'num?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orTerms?': type('string'),
        'q?': type('string'),
        'relatedSite?': type('string'),
        'rights?': type('string'),
        'safe?': type("'safeUndefined' | 'active' | 'high' | 'medium' | 'off'"),
        'searchType?': type("'searchTypeUndefined' | 'image'"),
        'siteSearch?': type('string'),
        'siteSearchFilter?': type("'siteSearchFilterUndefined' | 'e' | 'i'"),
        'sort?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SearchSchema),
}
