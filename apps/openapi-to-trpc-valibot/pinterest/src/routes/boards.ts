import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const boardsRouter = t.router({
  getBoards: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        privacy: v.optional(BoardPrivacyFilterSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My favorite summer recipes'] })),
        ),
        is_ads_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, the board will be ad-only and can store ad-only Pins.'),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
          ),
          v.metadata({ examples: ['Summer recipes'] }),
        ),
        privacy: v.pipe(
          v.optional(BoardPrivacySchema, 'PUBLIC'),
          v.description(
            '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
          ),
        ),
      }),
    )
    .output(BoardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(BoardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdPins: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        creative_types: v.optional(v.array(CreativeTypeSchema)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(v.boolean(), false),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinReadSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSections: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(BoardSectionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsBoardIdSections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardIdSectionsSectionId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(BoardSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardIdSectionsSectionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSectionsSectionIdPins: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinReadSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
