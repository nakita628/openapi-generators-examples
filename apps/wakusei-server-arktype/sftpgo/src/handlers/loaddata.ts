import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  APIKeySchema,
  AdminSchema,
  ApiResponseSchema,
  BaseVirtualFolderSchema,
  EventActionSchema,
  EventRuleSchema,
  GroupSchema,
  RoleSchema,
  ShareSchema,
  UserSchema,
} from '../components'

export const getLoaddata = os
  .route({
    method: 'GET',
    path: '/loaddata',
    tags: ['maintenance'],
    summary: 'Load data from path',
    description:
      'Restores SFTPGo data from a JSON backup file on the server. Objects will be restored one by one and the restore is stopped if a object cannot be added or updated, so it could happen a partial restore',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'scan-quota?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'input-file': type('string'),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoaddata = os
  .route({
    method: 'POST',
    path: '/loaddata',
    tags: ['maintenance'],
    summary: 'Load data',
    description:
      'Restores SFTPGo data from a JSON backup. Objects will be restored one by one and the restore is stopped if a object cannot be added or updated, so it could happen a partial restore',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'scan-quota?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'users?': type(UserSchema).array(),
      'folders?': type(BaseVirtualFolderSchema).array(),
      'groups?': type(GroupSchema).array(),
      'admins?': type(AdminSchema).array(),
      'api_keys?': type(APIKeySchema).array(),
      'shares?': type(ShareSchema).array(),
      'event_actions?': type(EventActionSchema).array(),
      'event_rules?': type(EventRuleSchema).array(),
      'roles?': type(RoleSchema).array(),
      'version?': type('number.integer'),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
