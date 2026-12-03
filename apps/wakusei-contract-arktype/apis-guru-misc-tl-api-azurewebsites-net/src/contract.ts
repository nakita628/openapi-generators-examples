import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postApiArticle: oc
    .route({
      method: 'POST',
      path: '/api/Article',
      tags: ['Article'],
      summary: 'Add new article\n            ',
      successStatus: 202,
      successDescription: 'messageId that can use to get the status of import later on.!',
    })
    .input(ArticleDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema),
  putApiArticle: oc
    .route({
      method: 'PUT',
      path: '/api/Article',
      tags: ['Article'],
      summary: 'update existing article\n            ',
      successStatus: 202,
      successDescription: 'messageId that can use to get the status of import later on.!',
    })
    .input(ArticleDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema),
  deleteApiArticle: oc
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
    .output(DefaultResponseDTOOfIntegerSchema),
  putApiArticleArticleGymDetails: oc
    .route({
      method: 'PUT',
      path: '/api/Article/ArticleGymDetails',
      tags: ['Article'],
      summary: 'Add article details that associate with a Gym\n            ',
      successStatus: 202,
      successDescription: 'messageId that can use to get the status of import later on.!',
    })
    .input(type(GymArticleDetailsDTOSchema).array())
    .output(DefaultResponseDTOOfStatusDTOSchema),
  getApiArticleGetAddons: oc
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
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
  getApiArticleGymArticleArticleIdGymId: oc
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
    .output(GymArticleDetailsDTOSchema),
  postApiArticleMeasureUnit: oc
    .route({
      method: 'POST',
      path: '/api/Article/MeasureUnit',
      tags: ['Article'],
      summary: 'Add measure unit',
      successStatus: 202,
    })
    .input(type(MeasureUnitDTOSchema).array())
    .output(DefaultResponseDTOOfStatusDTOSchema),
  getApiArticleMeasureUnits: oc
    .route({
      method: 'GET',
      path: '/api/Article/MeasureUnits',
      tags: ['Article'],
      summary: 'Get mesure units',
      successStatus: 202,
    })
    .input(type({ 'type?': type('string | null') }))
    .output(DefaultResponseDTOOfStatusDTOSchema),
  getApiArticleRevenueAccounts: oc
    .route({
      method: 'GET',
      path: '/api/Article/RevenueAccounts',
      tags: ['Article'],
      summary: 'Get Revenue Accounts ',
      successStatus: 202,
    })
    .output(DefaultResponseDTOOfStatusDTOSchema),
  getApiArticleSearch: oc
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
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
  putApiArticleUpdateStatus: oc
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
    .output(DefaultResponseDTOOfIntegerSchema),
  getApiArticleArticleID: oc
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
    .output(DefaultResponseDTOOfArticleDTOSchema),
  postApiAuthLogin: oc
    .route({
      method: 'POST',
      path: '/api/Auth/login',
      tags: ['Auth'],
      summary: 'Authenticate and provide token for autherizations.\n            ',
      successDescription: 'Authorizized with a new token or unauthorized request.',
    })
    .input(LoginDTOSchema),
  getApiGymGymID: oc
    .route({
      method: 'GET',
      path: '/api/Gym/{gymID}',
      tags: ['Gym'],
      summary:
        'Get gym details\nThis will return all properties related to gym entity\n            ',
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
    .output(DefaultResponseDTOOfGymDTOSchema),
  getApiMembership: oc
    .route({
      method: 'GET',
      path: '/api/Membership',
      tags: ['Membership'],
      summary:
        'Get all of the members details\nThis will return all properties related to member entity\n            ',
      successDescription: 'API Response with all Members entity as a list.',
    })
    .output(type(MemberDTOSchema).array()),
  postApiMembership: oc
    .route({
      method: 'POST',
      path: '/api/Membership',
      tags: ['Membership'],
      summary: 'Add new Member\n            ',
      successDescription: 'newly created member entity',
    })
    .input(MemberDTOSchema)
    .output(type('boolean')),
  getApiPackage: oc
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
    .output(DefaultResponseDTOOfPackageDTOSchema),
  postApiPackage: oc
    .route({
      method: 'POST',
      path: '/api/Package',
      tags: ['Package'],
      summary: 'Insert new package into the system\n            ',
      successStatus: 202,
      successDescription: 'messageId that can use to get the status of import later on.!',
    })
    .input(PackageDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema),
  putApiPackage: oc
    .route({
      method: 'PUT',
      path: '/api/Package',
      tags: ['Package'],
      summary: 'Update existing package by its ID\n            ',
      successStatus: 202,
      successDescription: 'messageId that can use to get the status of import later on.!',
    })
    .input(PackageDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema),
  deleteApiPackage: oc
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
    .output(DefaultResponseDTOOfBooleanSchema),
  getApiPackageSearch: oc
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
    .output(type(DefaultResponseDTOOfPackageSearchDTOSchema).array()),
  putApiPackageUpdateStatus: oc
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
    .output(DefaultResponseDTOOfBooleanSchema),
  getApiStatus: oc
    .route({
      method: 'GET',
      path: '/api/Status',
      tags: ['Status'],
      summary: 'Get the current status of message',
      successDescription: 'same response result will retrun with different status and messageText',
    })
    .input(type({ 'messageId?': type('string | null') }))
    .output(MessageStatusSchema),
  getApiTest: oc
    .route({
      method: 'GET',
      path: '/api/Test',
      tags: ['Test'],
      summary: 'Get the all Test objects.\n            ',
      successDescription: 'API Response with test objects as a list.',
    })
    .output(TestDTOSchema),
  getApiUser: oc
    .route({
      method: 'GET',
      path: '/api/User',
      tags: ['User'],
      summary:
        'Get all Users detail\nThis will return all properties related to User entity\n            ',
      successDescription: 'API Response with User entity',
    })
    .output(UserDTOSchema),
  postApiUserRegisterUser: oc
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
    ),
  putApiUserUpdateuser: oc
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
    ),
}
