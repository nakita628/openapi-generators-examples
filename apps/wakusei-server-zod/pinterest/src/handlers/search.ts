import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      query: z.string().exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
  )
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
    z.object({
      term: z.string(),
      country_code: z.string(),
      bookmark: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(SummaryPinSchema) }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      query: z.string(),
      bookmark: z.string().exactOptional(),
    }),
  )
  .output(z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
