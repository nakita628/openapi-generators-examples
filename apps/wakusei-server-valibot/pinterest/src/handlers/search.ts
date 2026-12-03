import { os } from '@orpc/server'
import * as v from 'valibot'
import { BoardSchema, PinSchema, SummaryPinSchema } from '../components'

export const getSearchBoards = os
  .route({
    method: 'GET',
    path: '/search/boards',
    tags: ['search'],
    summary: "Search user's boards",
    description:
      'Search for boards for the "operation user_account". This includes boards of all board types.\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      query: v.optional(v.string()),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPartnerPins = os
  .route({
    method: 'GET',
    path: '/search/partner/pins',
    tags: ['search'],
    summary: 'Search pins by a given search term',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet the top 10 Pins by a given search term.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      term: v.string(),
      country_code: v.string(),
      bookmark: v.optional(v.string()),
      locale: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(
    v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(SummaryPinSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPins = os
  .route({
    method: 'GET',
    path: '/search/pins',
    tags: ['search'],
    summary: "Search user's Pins",
    description:
      'Search for pins for the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      query: v.string(),
      bookmark: v.optional(v.string()),
    }),
  )
  .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
