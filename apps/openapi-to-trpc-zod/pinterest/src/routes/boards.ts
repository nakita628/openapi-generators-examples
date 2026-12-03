import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const boardsRouter = t.router({
  getBoards: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        privacy: BoardPrivacyFilterSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardId: t.procedure
    .input(
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardId: t.procedure
    .input(
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(BoardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdPins: t.procedure
    .input(
      z.object({
        board_id: z.string().regex(/^\d+$/),
        creative_types: z.array(CreativeTypeSchema).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.boolean().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinReadSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSections: t.procedure
    .input(
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(BoardSectionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsBoardIdSections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardIdSectionsSectionId: t.procedure
    .input(
      z.object({
        board_id: z.string().regex(/^\d+$/),
        section_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(BoardSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardIdSectionsSectionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSectionsSectionIdPins: t.procedure
    .input(
      z.object({
        board_id: z.string().regex(/^\d+$/),
        section_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinReadSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
