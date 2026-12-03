import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          privacy: Schema.optionalKey(BoardPrivacyFilterSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(BoardSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['My favorite summer recipes'],
            }),
          ),
          is_ads_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, the board will be ad-only and can store ad-only Pins.',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description:
              '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
            jsonSchemaExamples: ['Summer recipes'],
          }),
          privacy: BoardPrivacySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('PUBLIC')),
          ).annotate({
            description:
              '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['My favorite summer recipes'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
              jsonSchemaExamples: ['Summer recipes'],
            }),
          ),
          privacy: Schema.optionalKey(BoardUpdatePrivacySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardWithUpdatePrivacySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          creative_types: Schema.optionalKey(Schema.Array(CreativeTypeSchema)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          pin_metrics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(PinReadSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(BoardSectionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsBoardIdSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['549755885175'] })),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Salads'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardIdSectionsSectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          section_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardIdSectionsSectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          section_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['549755885175'] })),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Salads'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSectionsSectionIdPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          section_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(PinReadSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
