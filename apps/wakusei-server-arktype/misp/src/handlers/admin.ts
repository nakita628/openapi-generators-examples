import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ userId: UserIdSchema }))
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
  .input(type({ userId: UserIdSchema }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .input(type({ userId: UserIdSchema }))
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
    type({
      organisationId: type(OrganisationIdSchema).or(UUIDSchema),
      'name?': OrganisationNameSchema,
      'type?': OrganisationTypeSchema,
      'nationality?': type('string | null'),
      'sector?': type('string | null'),
      'contacts?': type('string | null'),
      'description?': type('string | null'),
      'local?': type('boolean | null'),
      'uuid?': type('string.uuid | null'),
      'restricted_to_domain?': type(
        type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ).array(),
      ).or('null'),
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
  .input(type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'id?': LogIdSchema,
      'title?': LogTitleSchema,
      'created?': type(DateRestSearchFilterSchema).or(DateIntervalRestSearchFilterSchema),
      'model?': ModelNameSchema,
      'model_id?': ModelIdSchema,
      'action?': LogActionTypeSchema,
      'user_id?': UserIdSchema,
      'change?': type('string').describe('Text search for log change property'),
      'email?': 'string.email',
      'org?': type('string').describe('Text search for log organisation name property'),
      'description?': type('string').describe('Text search for log change property'),
      'ip?': type('string').describe('Text search for log ip property'),
    }),
  )
  .output(type(type({ 'Log?': LogSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
