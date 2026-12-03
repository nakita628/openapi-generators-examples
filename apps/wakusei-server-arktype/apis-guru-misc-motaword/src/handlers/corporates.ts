import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserGroupListSchema,
  UserGroupSchema,
  UserListSchema,
} from '../components'

export const getCorporatesAll = os
  .route({
    method: 'GET',
    path: '/corporates/all',
    tags: ['Corporate'],
    summary: 'Get a list of corporate accounts',
    description: 'Get a list of corporate accounts',
    successDescription: 'Corporate account list',
  })
  .output(type(CorporateAccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporatesCorporateId = os
  .route({
    method: 'GET',
    path: '/corporates/{corporateId}',
    tags: ['Corporate'],
    summary: 'Get details of this corporate account',
    description: 'Get details of this corporate account',
    successDescription: 'Corporate account details',
  })
  .input(
    type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CorporateAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporatesCorporateIdPermissions = os
  .route({
    method: 'GET',
    path: '/corporates/{corporateId}/permissions',
    tags: ['Corporate'],
    summary:
      'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
    description:
      'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
    successDescription: 'List of permission strings',
  })
  .input(
    type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporatesCorporateIdUserGroups = os
  .route({
    method: 'GET',
    path: '/corporates/{corporateId}/user-groups',
    tags: ['Corporate'],
    summary: 'Get a list of user groups for this corporate account',
    description: 'Get a list of user groups for this corporate account',
    successDescription: 'User group list',
  })
  .input(
    type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(UserGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporatesCorporateIdUserGroups = os
  .route({
    method: 'POST',
    path: '/corporates/{corporateId}/user-groups',
    tags: ['Corporate'],
    summary: 'Create or update a corporate user group for this corporate account',
    description: 'Create or update a corporate user group for this corporate account',
    successDescription: 'User group list',
  })
  .input(
    type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'corporate_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': type('string'),
      'permissions?': type('string[]'),
    }),
  )
  .output(UserGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporatesCorporateIdUsers = os
  .route({
    method: 'GET',
    path: '/corporates/{corporateId}/users',
    tags: ['Corporate'],
    summary: 'Get a list of users for this corporate account',
    description: 'Get a list of users for this corporate account',
    successDescription: 'User list',
  })
  .input(
    type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
