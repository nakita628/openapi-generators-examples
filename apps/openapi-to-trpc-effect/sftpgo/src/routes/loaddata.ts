import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'scan-quota': Schema.optionalKey(Schema.Literals([0, 1, 2])),
          mode: Schema.optionalKey(Schema.Literals([0, 1, 2])),
          'input-file': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoaddata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'scan-quota': Schema.optionalKey(Schema.Literals([0, 1, 2])),
          mode: Schema.optionalKey(Schema.Literals([0, 1, 2])),
          users: Schema.optionalKey(Schema.Array(UserSchema)),
          folders: Schema.optionalKey(Schema.Array(BaseVirtualFolderSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          admins: Schema.optionalKey(Schema.Array(AdminSchema)),
          api_keys: Schema.optionalKey(Schema.Array(APIKeySchema)),
          shares: Schema.optionalKey(Schema.Array(ShareSchema)),
          event_actions: Schema.optionalKey(Schema.Array(EventActionSchema)),
          event_rules: Schema.optionalKey(Schema.Array(EventRuleSchema)),
          roles: Schema.optionalKey(Schema.Array(RoleSchema)),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
