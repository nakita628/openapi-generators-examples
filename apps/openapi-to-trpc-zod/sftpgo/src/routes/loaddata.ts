import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const loaddataRouter = t.router({
  getLoaddata: t.procedure
    .input(
      z.object({
        'scan-quota': z.union([z.literal(0), z.literal(1), z.literal(2)]).exactOptional(),
        mode: z.union([z.literal(0), z.literal(1), z.literal(2)]).exactOptional(),
        'input-file': z.string(),
      }),
    )
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoaddata: t.procedure
    .input(
      z.object({
        'scan-quota': z.union([z.literal(0), z.literal(1), z.literal(2)]).exactOptional(),
        mode: z.union([z.literal(0), z.literal(1), z.literal(2)]).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
