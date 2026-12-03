import { os } from '@orpc/server'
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

export const postApiArticle = os
  .route({
    method: 'POST',
    path: '/api/Article',
    tags: ['Article'],
    summary: 'Add new article\n            ',
    successStatus: 202,
    successDescription: 'messageId that can use to get the status of import later on.!',
  })
  .input(ArticleDTOSchema)
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiArticle = os
  .route({
    method: 'PUT',
    path: '/api/Article',
    tags: ['Article'],
    summary: 'update existing article\n            ',
    successStatus: 202,
    successDescription: 'messageId that can use to get the status of import later on.!',
  })
  .input(ArticleDTOSchema)
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiArticle = os
  .route({
    method: 'DELETE',
    path: '/api/Article',
    tags: ['Article'],
    summary: 'Delete article from the system\n            ',
    successDescription: 'operation was success(true) or fail(false) ',
  })
  .input(
    v.object({
      ArticleId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(DefaultResponseDTOOfIntegerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiArticleArticleGymDetails = os
  .route({
    method: 'PUT',
    path: '/api/Article/ArticleGymDetails',
    tags: ['Article'],
    summary: 'Add article details that associate with a Gym\n            ',
    successStatus: 202,
    successDescription: 'messageId that can use to get the status of import later on.!',
  })
  .input(v.array(GymArticleDetailsDTOSchema))
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleGetAddons = os
  .route({ method: 'GET', path: '/api/Article/GetAddons', tags: ['Article'] })
  .input(
    v.object({
      searchText: v.optional(v.nullable(v.string())),
      gymIds: v.optional(v.optional(v.nullable(v.string()), '-1')),
      type: v.optional(v.optional(v.nullable(v.string()), 'all')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleGymArticleArticleIdGymId = os
  .route({
    method: 'GET',
    path: '/api/Article/GymArticle/{articleId}/{gymId}',
    tags: ['Article'],
    summary: 'Get Gym specific properties for article\n            ',
    successDescription: 'API Response with Article entity',
  })
  .input(
    v.object({
      articleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      gymId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(GymArticleDetailsDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiArticleMeasureUnit = os
  .route({
    method: 'POST',
    path: '/api/Article/MeasureUnit',
    tags: ['Article'],
    summary: 'Add measure unit',
    successStatus: 202,
  })
  .input(v.array(MeasureUnitDTOSchema))
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleMeasureUnits = os
  .route({
    method: 'GET',
    path: '/api/Article/MeasureUnits',
    tags: ['Article'],
    summary: 'Get mesure units',
    successStatus: 202,
  })
  .input(v.object({ type: v.optional(v.nullable(v.string())) }))
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleRevenueAccounts = os
  .route({
    method: 'GET',
    path: '/api/Article/RevenueAccounts',
    tags: ['Article'],
    summary: 'Get Revenue Accounts ',
    successStatus: 202,
  })
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleSearch = os
  .route({
    method: 'GET',
    path: '/api/Article/Search',
    tags: ['Article'],
    summary: 'Search articles\nIt will only return basic information of article\n            ',
    successDescription: 'API Response with set of a Article entities',
  })
  .input(
    v.object({
      searchText: v.optional(v.nullable(v.string())),
      gymId: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
      type: v.optional(v.optional(v.nullable(v.string()), 'all')),
      orderBy: v.optional(v.optional(v.nullable(v.string()), '1')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      activeStatus: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiArticleUpdateStatus = os
  .route({
    method: 'PUT',
    path: '/api/Article/UpdateStatus',
    tags: ['Article'],
    summary: 'Deactivate existing article ',
  })
  .input(
    v.object({
      ArticleId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userName: v.optional(v.nullable(v.string())),
    }),
  )
  .output(DefaultResponseDTOOfIntegerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleArticleID = os
  .route({
    method: 'GET',
    path: '/api/Article/{articleID}',
    tags: ['Article'],
    summary:
      'Get article details\nThis will return all properties related to article entity\n            ',
    successDescription: 'API Response with Article entity',
  })
  .input(
    v.object({
      articleID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DefaultResponseDTOOfArticleDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthLogin = os
  .route({
    method: 'POST',
    path: '/api/Auth/login',
    tags: ['Auth'],
    summary: 'Authenticate and provide token for autherizations.\n            ',
    successDescription: 'Authorizized with a new token or unauthorized request.',
  })
  .input(LoginDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGymGymID = os
  .route({
    method: 'GET',
    path: '/api/Gym/{gymID}',
    tags: ['Gym'],
    summary: 'Get gym details\nThis will return all properties related to gym entity\n            ',
    successDescription: 'API Response with Gym entity',
  })
  .input(
    v.object({
      gymID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DefaultResponseDTOOfGymDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembership = os
  .route({
    method: 'GET',
    path: '/api/Membership',
    tags: ['Membership'],
    summary:
      'Get all of the members details\nThis will return all properties related to member entity\n            ',
    successDescription: 'API Response with all Members entity as a list.',
  })
  .output(v.array(MemberDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMembership = os
  .route({
    method: 'POST',
    path: '/api/Membership',
    tags: ['Membership'],
    summary: 'Add new Member\n            ',
    successDescription: 'newly created member entity',
  })
  .input(MemberDTOSchema)
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPackage = os
  .route({
    method: 'GET',
    path: '/api/Package',
    tags: ['Package'],
    summary: 'Get package details by packageId\n            ',
    successDescription: 'all the fields that related to the package',
  })
  .input(
    v.object({
      packageId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(DefaultResponseDTOOfPackageDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPackage = os
  .route({
    method: 'POST',
    path: '/api/Package',
    tags: ['Package'],
    summary: 'Insert new package into the system\n            ',
    successStatus: 202,
    successDescription: 'messageId that can use to get the status of import later on.!',
  })
  .input(PackageDTOSchema)
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPackage = os
  .route({
    method: 'PUT',
    path: '/api/Package',
    tags: ['Package'],
    summary: 'Update existing package by its ID\n            ',
    successStatus: 202,
    successDescription: 'messageId that can use to get the status of import later on.!',
  })
  .input(PackageDTOSchema)
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPackage = os
  .route({
    method: 'DELETE',
    path: '/api/Package',
    tags: ['Package'],
    summary: 'Delete existing package\n            ',
    successDescription:
      'status 1  : success, status 404 : package not found, status -2: package already in use ',
  })
  .input(
    v.object({
      PackageId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(DefaultResponseDTOOfBooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPackageSearch = os
  .route({
    method: 'GET',
    path: '/api/Package/Search',
    tags: ['Package'],
    summary: 'Search packages\n            ',
    successDescription: 'basic information of package entity',
  })
  .input(
    v.object({
      searchText: v.optional(v.nullable(v.string())),
      gymId: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
      type: v.optional(v.optional(v.nullable(v.string()), 'all')),
      orderBy: v.optional(v.optional(v.nullable(v.string()), '1')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      activeStatus: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      categoryId: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
      startpPrice: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      endPrice: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '9999999',
          ),
          v.metadata({ default: 9999999 }),
        ),
      ),
      requestSource: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(v.array(DefaultResponseDTOOfPackageSearchDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPackageUpdateStatus = os
  .route({
    method: 'PUT',
    path: '/api/Package/UpdateStatus',
    tags: ['Package'],
    summary: 'Status update of existing package ',
    successDescription:
      'status 1 : success, status 404 : package not found, status -2: package already in use ',
  })
  .input(
    v.object({
      packageId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      userName: v.optional(v.optional(v.nullable(v.string()), 'system')),
    }),
  )
  .output(DefaultResponseDTOOfBooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStatus = os
  .route({
    method: 'GET',
    path: '/api/Status',
    tags: ['Status'],
    summary: 'Get the current status of message',
    successDescription: 'same response result will retrun with different status and messageText',
  })
  .input(v.object({ messageId: v.optional(v.nullable(v.string())) }))
  .output(MessageStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTest = os
  .route({
    method: 'GET',
    path: '/api/Test',
    tags: ['Test'],
    summary: 'Get the all Test objects.\n            ',
    successDescription: 'API Response with test objects as a list.',
  })
  .output(TestDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUser = os
  .route({
    method: 'GET',
    path: '/api/User',
    tags: ['User'],
    summary:
      'Get all Users detail\nThis will return all properties related to User entity\n            ',
    successDescription: 'API Response with User entity',
  })
  .output(UserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserRegisterUser = os
  .route({
    method: 'POST',
    path: '/api/User/registerUser',
    tags: ['User'],
    summary: 'Register a new User\n            ',
    successDescription: 'API Response',
  })
  .input(
    v.object({
      UserId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      AccountNumber: v.optional(v.nullable(v.string())),
      GymNumber: v.optional(v.nullable(v.string())),
      ExternalEntityNumber: v.optional(v.nullable(v.string())),
      Name: v.optional(v.nullable(v.string())),
      Number: v.optional(v.nullable(v.string())),
      IntroduceBy: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      Guardian: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      TypeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserUpdateuser = os
  .route({
    method: 'PUT',
    path: '/api/User/updateuser',
    tags: ['User'],
    summary: 'Update an exsisting User\n            ',
    successDescription: 'API Response true or false',
  })
  .input(
    v.object({
      UserId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      AccountNumber: v.optional(v.nullable(v.string())),
      GymNumber: v.optional(v.nullable(v.string())),
      ExternalEntityNumber: v.optional(v.nullable(v.string())),
      Name: v.optional(v.nullable(v.string())),
      Number: v.optional(v.nullable(v.string())),
      IntroduceBy: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      Guardian: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      TypeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
