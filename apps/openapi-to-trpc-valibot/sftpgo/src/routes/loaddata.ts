import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const loaddataRouter = t.router({
  getLoaddata: t.procedure
    .input(
      v.object({
        'scan-quota': v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)])),
        mode: v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)])),
        'input-file': v.string(),
      }),
    )
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoaddata: t.procedure
    .input(
      v.partial(
        v.object({
          'scan-quota': v.union([v.literal(0), v.literal(1), v.literal(2)]),
          mode: v.union([v.literal(0), v.literal(1), v.literal(2)]),
          users: v.array(UserSchema),
          folders: v.array(BaseVirtualFolderSchema),
          groups: v.array(GroupSchema),
          admins: v.array(AdminSchema),
          api_keys: v.array(APIKeySchema),
          shares: v.array(ShareSchema),
          event_actions: v.array(EventActionSchema),
          event_rules: v.array(EventRuleSchema),
          roles: v.array(RoleSchema),
          version: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
