import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchSchema } from '../components'

export const getCustomsearchV1 = os
  .route({
    method: 'GET',
    path: '/customsearch/v1',
    tags: ['cse'],
    description:
      'Returns metadata about the search performed, metadata about the engine used for the search, and the search results.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      c2coff: v.optional(v.string()),
      cr: v.optional(v.string()),
      cx: v.optional(v.string()),
      dateRestrict: v.optional(v.string()),
      exactTerms: v.optional(v.string()),
      excludeTerms: v.optional(v.string()),
      fileType: v.optional(v.string()),
      filter: v.optional(v.string()),
      gl: v.optional(v.string()),
      googlehost: v.optional(v.string()),
      highRange: v.optional(v.string()),
      hl: v.optional(v.string()),
      hq: v.optional(v.string()),
      imgColorType: v.optional(
        v.picklist(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
      ),
      imgDominantColor: v.optional(
        v.picklist([
          'imgDominantColorUndefined',
          'black',
          'blue',
          'brown',
          'gray',
          'green',
          'orange',
          'pink',
          'purple',
          'red',
          'teal',
          'white',
          'yellow',
        ]),
      ),
      imgSize: v.optional(
        v.picklist([
          'imgSizeUndefined',
          'HUGE',
          'ICON',
          'LARGE',
          'MEDIUM',
          'SMALL',
          'XLARGE',
          'XXLARGE',
        ]),
      ),
      imgType: v.optional(
        v.picklist([
          'imgTypeUndefined',
          'clipart',
          'face',
          'lineart',
          'stock',
          'photo',
          'animated',
        ]),
      ),
      linkSite: v.optional(v.string()),
      lowRange: v.optional(v.string()),
      lr: v.optional(v.string()),
      num: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      orTerms: v.optional(v.string()),
      q: v.optional(v.string()),
      relatedSite: v.optional(v.string()),
      rights: v.optional(v.string()),
      safe: v.optional(v.picklist(['safeUndefined', 'active', 'high', 'medium', 'off'])),
      searchType: v.optional(v.picklist(['searchTypeUndefined', 'image'])),
      siteSearch: v.optional(v.string()),
      siteSearchFilter: v.optional(v.picklist(['siteSearchFilterUndefined', 'e', 'i'])),
      sort: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomsearchV1Siterestrict = os
  .route({
    method: 'GET',
    path: '/customsearch/v1/siterestrict',
    tags: ['cse'],
    description:
      'Returns metadata about the search performed, metadata about the engine used for the search, and the search results. Uses a small set of url patterns.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      c2coff: v.optional(v.string()),
      cr: v.optional(v.string()),
      cx: v.optional(v.string()),
      dateRestrict: v.optional(v.string()),
      exactTerms: v.optional(v.string()),
      excludeTerms: v.optional(v.string()),
      fileType: v.optional(v.string()),
      filter: v.optional(v.string()),
      gl: v.optional(v.string()),
      googlehost: v.optional(v.string()),
      highRange: v.optional(v.string()),
      hl: v.optional(v.string()),
      hq: v.optional(v.string()),
      imgColorType: v.optional(
        v.picklist(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
      ),
      imgDominantColor: v.optional(
        v.picklist([
          'imgDominantColorUndefined',
          'black',
          'blue',
          'brown',
          'gray',
          'green',
          'orange',
          'pink',
          'purple',
          'red',
          'teal',
          'white',
          'yellow',
        ]),
      ),
      imgSize: v.optional(
        v.picklist([
          'imgSizeUndefined',
          'HUGE',
          'ICON',
          'LARGE',
          'MEDIUM',
          'SMALL',
          'XLARGE',
          'XXLARGE',
        ]),
      ),
      imgType: v.optional(
        v.picklist([
          'imgTypeUndefined',
          'clipart',
          'face',
          'lineart',
          'stock',
          'photo',
          'animated',
        ]),
      ),
      linkSite: v.optional(v.string()),
      lowRange: v.optional(v.string()),
      lr: v.optional(v.string()),
      num: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      orTerms: v.optional(v.string()),
      q: v.optional(v.string()),
      relatedSite: v.optional(v.string()),
      rights: v.optional(v.string()),
      safe: v.optional(v.picklist(['safeUndefined', 'active', 'high', 'medium', 'off'])),
      searchType: v.optional(v.picklist(['searchTypeUndefined', 'image'])),
      siteSearch: v.optional(v.string()),
      siteSearchFilter: v.optional(v.picklist(['siteSearchFilterUndefined', 'e', 'i'])),
      sort: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
