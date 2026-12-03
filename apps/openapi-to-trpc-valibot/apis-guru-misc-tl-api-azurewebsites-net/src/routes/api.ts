import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(ArticleDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticle: t.procedure
    .input(ArticleDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArticle: t.procedure
    .input(
      v.partial(
        v.object({
          ArticleId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(DefaultResponseDTOOfIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleArticleGymDetails: t.procedure
    .input(v.array(GymArticleDetailsDTOSchema))
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGetAddons: t.procedure
    .input(
      v.object({
        searchText: v.optional(v.nullable(v.string())),
        gymIds: v.optional(v.nullable(v.string()), '-1'),
        type: v.optional(v.nullable(v.string()), 'all'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGymArticleArticleIdGymId: t.procedure
    .input(
      v.object({
        articleId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        gymId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(GymArticleDetailsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticleMeasureUnit: t.procedure
    .input(v.array(MeasureUnitDTOSchema))
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleMeasureUnits: t.procedure
    .input(v.partial(v.object({ type: v.nullable(v.string()) })))
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleRevenueAccounts: t.procedure
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleSearch: t.procedure
    .input(
      v.object({
        searchText: v.optional(v.nullable(v.string())),
        gymId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        type: v.optional(v.nullable(v.string()), 'all'),
        orderBy: v.optional(v.nullable(v.string()), '1'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        activeStatus: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleUpdateStatus: t.procedure
    .input(
      v.partial(
        v.object({
          ArticleId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userName: v.nullable(v.string()),
        }),
      ),
    )
    .output(DefaultResponseDTOOfIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleArticleID: t.procedure
    .input(
      v.object({
        articleID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DefaultResponseDTOOfArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogin: t.procedure.input(LoginDTOSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGymGymID: t.procedure
    .input(
      v.object({
        gymID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DefaultResponseDTOOfGymDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembership: t.procedure.output(v.array(MemberDTOSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMembership: t.procedure
    .input(MemberDTOSchema)
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackage: t.procedure
    .input(
      v.partial(
        v.object({
          packageId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(DefaultResponseDTOOfPackageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPackage: t.procedure
    .input(PackageDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPackage: t.procedure
    .input(PackageDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPackage: t.procedure
    .input(
      v.partial(
        v.object({
          PackageId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(DefaultResponseDTOOfBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackageSearch: t.procedure
    .input(
      v.object({
        searchText: v.optional(v.nullable(v.string())),
        gymId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        type: v.optional(v.nullable(v.string()), 'all'),
        orderBy: v.optional(v.nullable(v.string()), '1'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        activeStatus: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        categoryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        startpPrice: v.optional(v.number(), 0),
        endPrice: v.optional(v.number(), 9999999),
        requestSource: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(v.array(DefaultResponseDTOOfPackageSearchDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPackageUpdateStatus: t.procedure
    .input(
      v.object({
        packageId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        status: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        userName: v.optional(v.nullable(v.string()), 'system'),
      }),
    )
    .output(DefaultResponseDTOOfBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatus: t.procedure
    .input(v.partial(v.object({ messageId: v.nullable(v.string()) })))
    .output(MessageStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTest: t.procedure.output(TestDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUser: t.procedure.output(UserDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserRegisterUser: t.procedure
    .input(
      v.partial(
        v.object({
          UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          AccountNumber: v.nullable(v.string()),
          GymNumber: v.nullable(v.string()),
          ExternalEntityNumber: v.nullable(v.string()),
          Name: v.nullable(v.string()),
          Number: v.nullable(v.string()),
          IntroduceBy: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Guardian: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          TypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUpdateuser: t.procedure
    .input(
      v.partial(
        v.object({
          UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          AccountNumber: v.nullable(v.string()),
          GymNumber: v.nullable(v.string()),
          ExternalEntityNumber: v.nullable(v.string()),
          Name: v.nullable(v.string()),
          Number: v.nullable(v.string()),
          IntroduceBy: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Guardian: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          TypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
