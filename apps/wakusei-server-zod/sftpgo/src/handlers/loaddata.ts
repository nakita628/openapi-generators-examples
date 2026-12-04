import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'scan-quota': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2)]),
        )
        .exactOptional(),
      mode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2)]),
        )
        .exactOptional(),
      'input-file': z.string(),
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
    z.object({
      'scan-quota': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2)]),
        )
        .exactOptional(),
      mode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2)]),
        )
        .exactOptional(),
      users: z.array(UserSchema).exactOptional(),
      folders: z.array(BaseVirtualFolderSchema).exactOptional(),
      groups: z.array(GroupSchema).exactOptional(),
      admins: z.array(AdminSchema).exactOptional(),
      api_keys: z.array(APIKeySchema).exactOptional(),
      shares: z.array(ShareSchema).exactOptional(),
      event_actions: z.array(EventActionSchema).exactOptional(),
      event_rules: z.array(EventRuleSchema).exactOptional(),
      roles: z.array(RoleSchema).exactOptional(),
      version: z.int().exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
