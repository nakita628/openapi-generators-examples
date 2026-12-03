import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  ExtendedUserSchema,
  LimitSearchFilterSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogSchema,
  LogTitleSchema,
  ModelIdSchema,
  ModelNameSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
  UserListSchema,
  UserNoIdSchema,
  UserSchema,
} from '../components'

export const postAdminUsersAdd = os
  .route({
    method: 'POST',
    path: '/admin/users/add',
    tags: ['Users'],
    summary: 'Add user',
    successDescription: 'User response',
  })
  .input(UserNoIdSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersEditUserId = os
  .route({
    method: 'PUT',
    path: '/admin/users/edit/{userId}',
    tags: ['Users'],
    summary: 'Edit user',
    successDescription: 'User response',
  })
  .input(z.object({ userId: UserIdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersDeleteUserId = os
  .route({
    method: 'DELETE',
    path: '/admin/users/delete/{userId}',
    tags: ['Users'],
    summary: 'Delete user',
    successDescription: 'Delete user response',
  })
  .input(z.object({ userId: UserIdSchema }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['User deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['User deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/admin/users/delete/1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsers = os
  .route({
    method: 'GET',
    path: '/admin/users',
    tags: ['Users'],
    summary: 'Get users',
    successDescription: 'User list response',
  })
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersViewUserId = os
  .route({
    method: 'GET',
    path: '/admin/users/view/{userId}',
    tags: ['Users'],
    summary: 'Get user by ID',
    successDescription: 'Extended user response',
  })
  .input(z.object({ userId: UserIdSchema }))
  .output(ExtendedUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminOrganisationsAdd = os
  .route({
    method: 'POST',
    path: '/admin/organisations/add',
    tags: ['Organisations'],
    summary: 'Add organisation',
    successDescription: 'Organisation list response',
  })
  .input(OrganisationNoIdSchema)
  .output(OrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminOrganisationsEditOrganisationId = os
  .route({
    method: 'PUT',
    path: '/admin/organisations/edit/{organisationId}',
    tags: ['Organisations'],
    summary: 'Edit organisation',
    successDescription: 'Organisation list response',
  })
  .input(
    z.object({
      organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
      name: OrganisationNameSchema.exactOptional(),
      type: OrganisationTypeSchema.exactOptional(),
      nationality: z.string().nullable().exactOptional(),
      sector: z.string().nullable().exactOptional(),
      contacts: z.string().nullable().exactOptional(),
      description: z.string().nullable().exactOptional(),
      local: z.boolean().nullable().exactOptional(),
      uuid: z.uuid().nullable().exactOptional(),
      restricted_to_domain: z.array(z.hostname()).nullable().exactOptional(),
    }),
  )
  .output(OrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminOrganisationsDeleteOrganisationId = os
  .route({
    method: 'DELETE',
    path: '/admin/organisations/delete/{organisationId}',
    tags: ['Organisations'],
    summary: 'Delete organisation',
    successDescription: 'Delete organisation response',
  })
  .input(z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Organisation deleted'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Organisation deleted'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/admin/organisations/delete/1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminLogs = os
  .route({
    method: 'POST',
    path: '/admin/logs',
    tags: ['Logs'],
    summary: 'Get instance logs',
    successDescription: 'Get logs response',
  })
  .input(
    z.object({
      page: PageSearchFilterSchema.exactOptional(),
      limit: LimitSearchFilterSchema.exactOptional(),
      id: LogIdSchema.exactOptional(),
      title: LogTitleSchema.exactOptional(),
      created: z
        .xor([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])
        .exactOptional(),
      model: ModelNameSchema.exactOptional(),
      model_id: ModelIdSchema.exactOptional(),
      action: LogActionTypeSchema.exactOptional(),
      user_id: UserIdSchema.exactOptional(),
      change: z
        .string()
        .meta({
          description: 'Text search for log change property',
          examples: ['%name () => (ORGNAME)%'],
        })
        .exactOptional(),
      email: z.email().exactOptional(),
      org: z
        .string()
        .meta({
          description: 'Text search for log organisation name property',
          examples: ['ORG_%'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'Text search for log change property',
          examples: ['%updated by User%'],
        })
        .exactOptional(),
      ip: z.string().meta({ description: 'Text search for log ip property' }).exactOptional(),
    }),
  )
  .output(z.array(z.object({ Log: LogSchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
