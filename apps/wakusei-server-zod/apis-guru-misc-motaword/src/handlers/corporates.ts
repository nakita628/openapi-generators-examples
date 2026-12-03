import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(CorporateAccountSchema))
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
  .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      corporateId: z.coerce.bigint().pipe(z.int64()),
      corporate_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      name: z.string().exactOptional(),
      permissions: z.array(z.string()).exactOptional(),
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
  .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
