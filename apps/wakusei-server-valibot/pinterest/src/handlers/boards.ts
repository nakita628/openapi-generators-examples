import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      privacy: v.optional(BoardPrivacyFilterSchema),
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
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My favorite summer recipes'] })),
      ),
      is_ads_only: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, the board will be ad-only and can store ad-only Pins.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
        ),
        v.metadata({ examples: ['Summer recipes'] }),
      ),
      privacy: v.optional(
        v.pipe(
          v.optional(BoardPrivacySchema, 'PUBLIC'),
          v.description(
            '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
          ),
        ),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My favorite summer recipes'] })),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
          ),
          v.metadata({ examples: ['Summer recipes'] }),
        ),
      ),
      privacy: v.optional(BoardUpdatePrivacySchema),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      creative_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CreativeTypeSchema),
        ),
      ),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      pin_metrics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinReadSchema) }))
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
  .output(
    v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSectionSchema) }),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['549755885175'] }))),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(180)),
        v.metadata({ examples: ['Salads'] }),
      ),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['549755885175'] }))),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(180)),
        v.metadata({ examples: ['Salads'] }),
      ),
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
    v.object({
      board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
  .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinReadSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
