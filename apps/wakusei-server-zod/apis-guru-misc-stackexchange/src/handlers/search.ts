import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    description:
      'Searches a site for any questions which fit the given criteria.\n \nThis method is intentionally quite limited. For more general searching, you should use a proper internet search engine restricted to the domain of the site in question.\n \nAt least one of tagged or intitle must be set on this method. nottagged is only used if tagged is also set, for performance reasons.\n \ntagged and nottagged are semi-colon delimited list of tags. At least 1 tag in tagged will be on each returned question if it is passed, making it the OR equivalent of the AND version of tagged on /questions.\n \nThe sorts accepted by this method operate on the follow fields of the question object:\n - activity - last_activity_date\n - creation - creation_date\n - votes - score\n - relevance - matches the relevance tab on the site itself Does not accept min or max\n  activity is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n\n \nThis method returns a list of questions.\n',
  })
  .input(
    z.object({
      tagged: z.string().exactOptional(),
      order: z.enum(['desc', 'asc']).exactOptional(),
      max: z.string().exactOptional(),
      min: z.string().exactOptional(),
      sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
      fromdate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      todate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      callback: z.string().exactOptional(),
      site: z.string(),
      intitle: z.string().exactOptional(),
      nottagged: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchAdvanced = os
  .route({
    method: 'GET',
    path: '/search/advanced',
    description:
      "Searches a site for any questions which fit the given criteria.\n \nSearch criteria are expressed using the following parameters:\n  - q - a free form text parameter, will match all question properties based on an undocumented algorithm.\n - accepted - true to return only questions with accepted answers, false to return only those without. Omit to elide constraint.\n - answers - the minimum number of answers returned questions must have.\n - body - text which must appear in returned questions' bodies.\n - closed - true to return only closed questions, false to return only open ones. Omit to elide constraint.\n - migrated - true to return only questions migrated away from a site, false to return only those not. Omit to elide constraint.\n - notice - true to return only questions with post notices, false to return only those without. Omit to elide constraint.\n - nottagged - a semicolon delimited list of tags, none of which will be present on returned questions.\n - tagged - a semicolon delimited list of tags, of which at least one will be present on all returned questions.\n - title - text which must appear in returned questions' titles.\n - user - the id of the user who must own the questions returned.\n - url - a url which must be contained in a post, may include a wildcard.\n - views - the minimum number of views returned questions must have.\n - wiki - true to return only community wiki questions, false to return only non-community wiki ones. Omit to elide constraint.\n\n  \nAt least one additional parameter must be set if nottagged is set, for performance reasons.\n \nThe sorts accepted by this method operate on the follow fields of the question object:\n - activity - last_activity_date\n - creation - creation_date\n - votes - score\n - relevance - matches the relevance tab on the site itself Does not accept min or max\n  activity is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n\n \nThis method returns a list of questions.\n",
  })
  .input(
    z.object({
      tagged: z.string().exactOptional(),
      order: z.enum(['desc', 'asc']).exactOptional(),
      max: z.string().exactOptional(),
      min: z.string().exactOptional(),
      sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
      fromdate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      todate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      callback: z.string().exactOptional(),
      site: z.string(),
      accepted: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
      answers: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      body: z.string().exactOptional(),
      closed: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
      migrated: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
      notice: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
      nottagged: z.string().exactOptional(),
      q: z.string().exactOptional(),
      title: z.string().exactOptional(),
      url: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      views: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      wiki: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
