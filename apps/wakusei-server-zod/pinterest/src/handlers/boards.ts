import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      privacy: BoardPrivacyFilterSchema.exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ examples: ['My favorite summer recipes'] })
        .exactOptional(),
      is_ads_only: z
        .boolean()
        .default(false)
        .meta({
          description: 'If set to `true`, the board will be ad-only and can store ad-only Pins.',
          examples: [true],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
          examples: ['Summer recipes'],
        }),
      privacy: BoardPrivacySchema.default('PUBLIC')
        .meta({
          description:
            '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
        })
        .exactOptional(),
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ examples: ['My favorite summer recipes'] })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
          examples: ['Summer recipes'],
        })
        .exactOptional(),
      privacy: BoardUpdatePrivacySchema.exactOptional(),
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      creative_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CreativeTypeSchema),
        )
        .exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      pin_metrics: z.stringbool().default(false).exactOptional(),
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
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinReadSchema) }),
  )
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(BoardSectionSchema),
    }),
  )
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      id: z
        .string()
        .meta({ examples: ['549755885175'] })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(180)
        .meta({ examples: ['Salads'] }),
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      section_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      section_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      id: z
        .string()
        .meta({ examples: ['549755885175'] })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(180)
        .meta({ examples: ['Salads'] }),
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
    z.object({
      board_id: z.string().regex(/^\d+$/),
      section_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinReadSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
