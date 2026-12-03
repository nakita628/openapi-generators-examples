import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ArticleDTOSchema,
  DefaultResponseDTOOfArticleDTOSchema,
  DefaultResponseDTOOfBooleanSchema,
  DefaultResponseDTOOfGymDTOSchema,
  DefaultResponseDTOOfIntegerSchema,
  DefaultResponseDTOOfListOfArticleSearchDTOSchema,
  DefaultResponseDTOOfPackageDTOSchema,
  DefaultResponseDTOOfPackageSearchDTOSchema,
  DefaultResponseDTOOfStatusDTOSchema,
  GymArticleDetailsDTOSchema,
  LoginDTOSchema,
  MeasureUnitDTOSchema,
  MemberDTOSchema,
  MessageStatusSchema,
  PackageDTOSchema,
  TestDTOSchema,
  UserDTOSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  putApiArticle: t.procedure
    .input(Schema.toStandardSchemaV1(ArticleDTOSchema))
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticle: t.procedure
    .input(Schema.toStandardSchemaV1(ArticleDTOSchema))
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArticle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ArticleId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleArticleGymDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(GymArticleDetailsDTOSchema)))
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGetAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gymIds: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('-1')),
          ),
          type: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGymArticleArticleIdGymId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          articleId: Schema.Number.check(Schema.isInt32()),
          gymId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GymArticleDetailsDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticleMeasureUnit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(MeasureUnitDTOSchema)))
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleMeasureUnits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleRevenueAccounts: t.procedure
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gymId: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          type: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          orderBy: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          activeStatus: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleUpdateStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ArticleId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleArticleID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ articleID: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfArticleDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogin: t.procedure.input(Schema.toStandardSchemaV1(LoginDTOSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGymGymID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ gymID: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfGymDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembership: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMembership: t.procedure
    .input(Schema.toStandardSchemaV1(MemberDTOSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ packageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfPackageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPackage: t.procedure
    .input(Schema.toStandardSchemaV1(PackageDTOSchema))
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPackage: t.procedure
    .input(Schema.toStandardSchemaV1(PackageDTOSchema))
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PackageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfBooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackageSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gymId: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          type: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          orderBy: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          activeStatus: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          categoryId: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          startpPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          endPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(9999999))),
          requestSource: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DefaultResponseDTOOfPackageSearchDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPackageUpdateStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          packageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          userName: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('system')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultResponseDTOOfBooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ messageId: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTest: t.procedure.output(Schema.toStandardSchemaV1(TestDTOSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUser: t.procedure.output(Schema.toStandardSchemaV1(UserDTOSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserRegisterUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          AccountNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          GymNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ExternalEntityNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          IntroduceBy: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Guardian: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          TypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUpdateuser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          AccountNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          GymNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ExternalEntityNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          IntroduceBy: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Guardian: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          TypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
