import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(CorporateAccountSchema))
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
    v.object({
      corporateId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      corporateId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      corporateId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      corporateId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      corporate_id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      name: v.optional(v.string()),
      permissions: v.optional(v.array(v.string())),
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
    v.object({
      corporateId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
