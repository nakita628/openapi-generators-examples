import { os } from '@orpc/server'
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
    z.object({
      ArticleId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.array(GymArticleDetailsDTOSchema))
  .output(DefaultResponseDTOOfStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticleGetAddons = os
  .route({ method: 'GET', path: '/api/Article/GetAddons', tags: ['Article'] })
  .input(
    z.object({
      searchText: z.string().nullable().exactOptional(),
      gymIds: z.string().nullable().default('-1').exactOptional(),
      type: z.string().nullable().default('all').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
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
    z.object({
      articleId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      gymId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .input(z.array(MeasureUnitDTOSchema))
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
  .input(z.object({ type: z.string().nullable().exactOptional() }))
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
    z.object({
      searchText: z.string().nullable().exactOptional(),
      gymId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      type: z.string().nullable().default('all').exactOptional(),
      orderBy: z.string().nullable().default('1').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      activeStatus: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      ArticleId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userName: z.string().nullable().exactOptional(),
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
    z.object({
      articleID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      gymID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .output(z.array(MemberDTOSchema))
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
  .output(z.boolean())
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
    z.object({
      packageId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      PackageId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      searchText: z.string().nullable().exactOptional(),
      gymId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      type: z.string().nullable().default('all').exactOptional(),
      orderBy: z.string().nullable().default('1').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      activeStatus: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      categoryId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      startpPrice: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      endPrice: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(9999999)
        .exactOptional(),
      requestSource: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(z.array(DefaultResponseDTOOfPackageSearchDTOSchema))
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
    z.object({
      packageId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      userName: z.string().nullable().default('system').exactOptional(),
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
  .input(z.object({ messageId: z.string().nullable().exactOptional() }))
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
    z.object({
      UserId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      AccountNumber: z.string().nullable().exactOptional(),
      GymNumber: z.string().nullable().exactOptional(),
      ExternalEntityNumber: z.string().nullable().exactOptional(),
      Name: z.string().nullable().exactOptional(),
      Number: z.string().nullable().exactOptional(),
      IntroduceBy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Guardian: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      TypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      UserId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      AccountNumber: z.string().nullable().exactOptional(),
      GymNumber: z.string().nullable().exactOptional(),
      ExternalEntityNumber: z.string().nullable().exactOptional(),
      Name: z.string().nullable().exactOptional(),
      Number: z.string().nullable().exactOptional(),
      IntroduceBy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Guardian: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      TypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
