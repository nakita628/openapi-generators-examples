import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ ArticleId: z.int32().exactOptional() }))
    .output(DefaultResponseDTOOfIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleArticleGymDetails: t.procedure
    .input(z.array(GymArticleDetailsDTOSchema))
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGetAddons: t.procedure
    .input(
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymIds: z.string().nullable().default('-1').exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
      }),
    )
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGymArticleArticleIdGymId: t.procedure
    .input(z.object({ articleId: z.int32(), gymId: z.int32() }))
    .output(GymArticleDetailsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticleMeasureUnit: t.procedure
    .input(z.array(MeasureUnitDTOSchema))
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleMeasureUnits: t.procedure
    .input(z.object({ type: z.string().nullable().exactOptional() }))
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
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymId: z.int32().default(-1).exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        orderBy: z.string().nullable().default('1').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        activeStatus: z.int32().default(1).exactOptional(),
      }),
    )
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleUpdateStatus: t.procedure
    .input(
      z.object({
        ArticleId: z.int32().exactOptional(),
        status: z.int32().exactOptional(),
        userName: z.string().nullable().exactOptional(),
      }),
    )
    .output(DefaultResponseDTOOfIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleArticleID: t.procedure
    .input(z.object({ articleID: z.int32() }))
    .output(DefaultResponseDTOOfArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogin: t.procedure.input(LoginDTOSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGymGymID: t.procedure
    .input(z.object({ gymID: z.int32() }))
    .output(DefaultResponseDTOOfGymDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembership: t.procedure.output(z.array(MemberDTOSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMembership: t.procedure
    .input(MemberDTOSchema)
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackage: t.procedure
    .input(z.object({ packageId: z.int32().exactOptional() }))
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
    .input(z.object({ PackageId: z.int32().exactOptional() }))
    .output(DefaultResponseDTOOfBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackageSearch: t.procedure
    .input(
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymId: z.int32().default(-1).exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        orderBy: z.string().nullable().default('1').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        activeStatus: z.int32().default(1).exactOptional(),
        categoryId: z.int32().default(-1).exactOptional(),
        startpPrice: z.number().default(0).exactOptional(),
        endPrice: z.number().default(9999999).exactOptional(),
        requestSource: z.int32().default(1).exactOptional(),
      }),
    )
    .output(z.array(DefaultResponseDTOOfPackageSearchDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPackageUpdateStatus: t.procedure
    .input(
      z.object({
        packageId: z.int32().exactOptional(),
        status: z.int32().default(1).exactOptional(),
        userName: z.string().nullable().default('system').exactOptional(),
      }),
    )
    .output(DefaultResponseDTOOfBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatus: t.procedure
    .input(z.object({ messageId: z.string().nullable().exactOptional() }))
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
      z.object({
        UserId: z.int32().exactOptional(),
        AccountNumber: z.string().nullable().exactOptional(),
        GymNumber: z.string().nullable().exactOptional(),
        ExternalEntityNumber: z.string().nullable().exactOptional(),
        Name: z.string().nullable().exactOptional(),
        Number: z.string().nullable().exactOptional(),
        IntroduceBy: z.int32().exactOptional(),
        Guardian: z.int32().exactOptional(),
        TypeId: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUpdateuser: t.procedure
    .input(
      z.object({
        UserId: z.int32().exactOptional(),
        AccountNumber: z.string().nullable().exactOptional(),
        GymNumber: z.string().nullable().exactOptional(),
        ExternalEntityNumber: z.string().nullable().exactOptional(),
        Name: z.string().nullable().exactOptional(),
        Number: z.string().nullable().exactOptional(),
        IntroduceBy: z.int32().exactOptional(),
        Guardian: z.int32().exactOptional(),
        TypeId: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
