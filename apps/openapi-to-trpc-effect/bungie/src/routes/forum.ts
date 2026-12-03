import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ForumForumRecruitmentDetailSchema,
  ForumPostSearchResponseSchema,
  TagsModelsContractsTagResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ForumRouter = t.router({
  getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryFilter: Schema.Number.check(Schema.isInt32()),
          group: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          locales: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32()),
          pageSize: Schema.Number.check(Schema.isInt32()),
          quickDate: Schema.Number.check(Schema.isInt32()),
          sort: Schema.Number.check(Schema.isInt()),
          tagstring: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(ForumPostSearchResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryFilter: Schema.Number.check(Schema.isInt32()),
          locales: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32()),
          quickDate: Schema.Number.check(Schema.isInt32()),
          sort: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(ForumPostSearchResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortMode:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            getParentPost: Schema.Boolean,
            page: Schema.Number.check(Schema.isInt32()),
            pageSize: Schema.Number.check(Schema.isInt32()),
            parentPostId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            replySize: Schema.Number.check(Schema.isInt32()),
            rootThreadMode: Schema.Boolean,
            showbanned: Schema.optionalKey(Schema.String),
            sortMode: Schema.Number.check(Schema.isInt32()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Response: Schema.optionalKey(ForumPostSearchResponseSchema),
            ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            ErrorStatus: Schema.optionalKey(Schema.String),
            Message: Schema.optionalKey(Schema.String),
            MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            DetailedErrorTrace: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortMode:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            childPostId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            page: Schema.Number.check(Schema.isInt32()),
            pageSize: Schema.Number.check(Schema.isInt32()),
            replySize: Schema.Number.check(Schema.isInt32()),
            rootThreadMode: Schema.Boolean,
            showbanned: Schema.optionalKey(Schema.String),
            sortMode: Schema.Number.check(Schema.isInt32()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Response: Schema.optionalKey(ForumPostSearchResponseSchema),
            ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            ErrorStatus: Schema.optionalKey(Schema.String),
            Message: Schema.optionalKey(Schema.String),
            MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            DetailedErrorTrace: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getForumGetPostAndParentChildPostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          childPostId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          showbanned: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(ForumPostSearchResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetPostAndParentAwaitingApprovalChildPostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          childPostId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          showbanned: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(ForumPostSearchResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetTopicForContentContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetForumTagSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ partialtag: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Array(TagsModelsContractsTagResponseSchema)),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumPollTopicId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(ForumPostSearchResponseSchema),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForumRecruitSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Array(ForumForumRecruitmentDetailSchema)),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
