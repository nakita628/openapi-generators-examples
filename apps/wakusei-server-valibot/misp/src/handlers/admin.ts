import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ userId: UserIdSchema }))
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
  .input(v.object({ userId: UserIdSchema }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/admin/users/delete/1'] })),
      }),
    ),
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
  .input(v.object({ userId: UserIdSchema }))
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
    v.object({
      organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
      name: v.optional(OrganisationNameSchema),
      type: v.optional(OrganisationTypeSchema),
      nationality: v.optional(v.nullable(v.string())),
      sector: v.optional(v.nullable(v.string())),
      contacts: v.optional(v.nullable(v.string())),
      description: v.optional(v.nullable(v.string())),
      local: v.optional(v.nullable(v.boolean())),
      uuid: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      restricted_to_domain: v.optional(
        v.nullable(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ),
        ),
      ),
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
  .input(v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/admin/organisations/delete/1'] })),
      }),
    ),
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
    v.partial(
      v.object({
        page: PageSearchFilterSchema,
        limit: LimitSearchFilterSchema,
        id: LogIdSchema,
        title: LogTitleSchema,
        created: v.union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
        model: ModelNameSchema,
        model_id: ModelIdSchema,
        action: LogActionTypeSchema,
        user_id: UserIdSchema,
        change: v.pipe(
          v.string(),
          v.description('Text search for log change property'),
          v.metadata({ examples: ['%name () => (ORGNAME)%'] }),
        ),
        email: v.pipe(v.string(), v.email()),
        org: v.pipe(
          v.string(),
          v.description('Text search for log organisation name property'),
          v.metadata({ examples: ['ORG_%'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Text search for log change property'),
          v.metadata({ examples: ['%updated by User%'] }),
        ),
        ip: v.pipe(v.string(), v.description('Text search for log ip property')),
      }),
    ),
  )
  .output(v.array(v.partial(v.object({ Log: LogSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
