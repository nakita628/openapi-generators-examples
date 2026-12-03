import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'query?': type('string'),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() }))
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
    type({
      term: type('string'),
      country_code: type('string'),
      'bookmark?': type('string'),
      'locale?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(SummaryPinSchema).array() }))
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
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      query: type('string'),
      'bookmark?': type('string'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(PinSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
