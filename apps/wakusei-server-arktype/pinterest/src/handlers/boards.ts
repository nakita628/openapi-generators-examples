import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BoardPrivacyFilterSchema,
  BoardPrivacySchema,
  BoardSchema,
  BoardSectionSchema,
  BoardUpdatePrivacySchema,
  BoardWithUpdatePrivacySchema,
  CreativeTypeSchema,
  PinReadSchema,
} from '../components'

export const getBoards = os
  .route({
    method: 'GET',
    path: '/boards',
    tags: ['boards'],
    summary: 'List boards',
    description:
      'Get a list of the boards owned by the "operation user_account" + group boards where this account is a collaborator\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\nOptional: Specify a privacy type (public, protected, or secret) to indicate which boards to return.\n* If no privacy is specified, all boards that can be returned (based on the scopes of the token and ad_account role if applicable) will be returned.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'privacy?': BoardPrivacyFilterSchema,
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

export const postBoards = os
  .route({
    method: 'POST',
    path: '/boards',
    tags: ['boards'],
    summary: 'Create board',
    description:
      'Create a board owned by the "operation user_account".\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'description?': type('string | null'),
      'is_ads_only?': type('boolean').describe(
        'If set to `true`, the board will be ad-only and can store ad-only Pins.',
      ),
      name: type('string').describe(
        '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
      ),
      'privacy?': BoardPrivacySchema.describe(
        '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
      ),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsBoardId = os
  .route({
    method: 'GET',
    path: '/boards/{board_id}',
    tags: ['boards'],
    summary: 'Get board',
    description:
      'Get a board owned by the operation user_account - or a group board that has been shared with this account.\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsBoardId = os
  .route({
    method: 'DELETE',
    path: '/boards/{board_id}',
    tags: ['boards'],
    summary: 'Delete board',
    description:
      'Delete a board owned by the "operation user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBoardsBoardId = os
  .route({
    method: 'PATCH',
    path: '/boards/{board_id}',
    tags: ['boards'],
    summary: 'Update board',
    description:
      'Update a board owned by the "operating user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'description?': type('string | null'),
      'name?': type('string').describe(
        '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
      ),
      'privacy?': BoardUpdatePrivacySchema,
    }),
  )
  .output(BoardWithUpdatePrivacySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsBoardIdPins = os
  .route({
    method: 'GET',
    path: '/boards/{board_id}/pins',
    tags: ['boards'],
    summary: 'List Pins on board',
    description:
      'Get a list of the Pins on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\n- Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      'creative_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CreativeTypeSchema).array(),
      ),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsBoardIdSections = os
  .route({
    method: 'GET',
    path: '/boards/{board_id}/sections',
    tags: ['boards'],
    summary: 'List board sections',
    description:
      'Get a list of all board sections from a board owned by the "operation user_account" - or a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(BoardSectionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsBoardIdSections = os
  .route({
    method: 'POST',
    path: '/boards/{board_id}/sections',
    tags: ['boards'],
    summary: 'Create board section',
    description:
      'Create a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'id?': type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
    }),
  )
  .output(BoardSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsBoardIdSectionsSectionId = os
  .route({
    method: 'DELETE',
    path: '/boards/{board_id}/sections/{section_id}',
    tags: ['boards'],
    summary: 'Delete board section',
    description:
      'Delete a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      section_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(BoardSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBoardsBoardIdSectionsSectionId = os
  .route({
    method: 'PATCH',
    path: '/boards/{board_id}/sections/{section_id}',
    tags: ['boards'],
    summary: 'Update board section',
    description:
      'Update a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      section_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'id?': type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
    }),
  )
  .output(BoardSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsBoardIdSectionsSectionIdPins = os
  .route({
    method: 'GET',
    path: '/boards/{board_id}/sections/{section_id}/pins',
    tags: ['boards'],
    summary: 'List Pins on board section',
    description:
      'Get a list of the Pins on a board section of a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      board_id: type('string').and(/^\d+$/),
      section_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
