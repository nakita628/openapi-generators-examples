import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ArticleId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type(GymArticleDetailsDTOSchema).array())
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleGetAddons = os
  .route({ method: 'GET', path: '/api/Article/GetAddons', tags: ['Article'] })
  .input(
    type({
      'searchText?': type('string | null'),
      'gymIds?': type('string | null'),
      'type?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      articleId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      gymId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type(MeasureUnitDTOSchema).array())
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
  .input(type({ 'type?': type('string | null') }))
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
    type({
      'searchText?': type('string | null'),
      'gymId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('string | null'),
      'orderBy?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'activeStatus?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'ArticleId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userName?': type('string | null'),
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
    type({
      articleID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      gymID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .output(type(MemberDTOSchema).array())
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
  .output(type('boolean'))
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
    type({
      'packageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'PackageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'searchText?': type('string | null'),
      'gymId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('string | null'),
      'orderBy?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'activeStatus?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'categoryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startpPrice?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'endPrice?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'requestSource?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(DefaultResponseDTOOfPackageSearchDTOSchema).array())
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
    type({
      'packageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userName?': type('string | null'),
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
  .input(type({ 'messageId?': type('string | null') }))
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
    type({
      'UserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'AccountNumber?': type('string | null'),
      'GymNumber?': type('string | null'),
      'ExternalEntityNumber?': type('string | null'),
      'Name?': type('string | null'),
      'Number?': type('string | null'),
      'IntroduceBy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Guardian?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'TypeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'UserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'AccountNumber?': type('string | null'),
      'GymNumber?': type('string | null'),
      'ExternalEntityNumber?': type('string | null'),
      'Name?': type('string | null'),
      'Number?': type('string | null'),
      'IntroduceBy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Guardian?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'TypeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
