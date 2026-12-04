import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'scan-quota': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
        ),
      ),
      'input-file': v.string(),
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
    v.object({
      'scan-quota': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
        ),
      ),
      users: v.optional(v.array(UserSchema)),
      folders: v.optional(v.array(BaseVirtualFolderSchema)),
      groups: v.optional(v.array(GroupSchema)),
      admins: v.optional(v.array(AdminSchema)),
      api_keys: v.optional(v.array(APIKeySchema)),
      shares: v.optional(v.array(ShareSchema)),
      event_actions: v.optional(v.array(EventActionSchema)),
      event_rules: v.optional(v.array(EventRuleSchema)),
      roles: v.optional(v.array(RoleSchema)),
      version: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
