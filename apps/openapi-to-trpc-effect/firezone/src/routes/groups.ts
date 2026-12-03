import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GroupCreateRequestSchema,
  GroupListResponseSchema,
  GroupResponseSchema,
  MembershipListResponseSchema,
  MembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          directory_id: Schema.optionalKey(Schema.String),
          entity_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          memberships: Schema.Array(
            Schema.Struct({
              actor_id: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({ description: 'Actor ID' }),
              ),
            }),
          ).annotate({
            jsonSchemaExamples: [
              [
                { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
                { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
              ],
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          memberships: Schema.Struct({
            add: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({ description: 'Actor ID' }),
              ).annotate({
                description: 'Array of Actor IDs',
                jsonSchemaExamples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']],
              }),
            ),
            remove: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({ description: 'Actor ID' }),
              ).annotate({
                description: 'Array of Actor IDs',
                jsonSchemaExamples: [['89d22f71-939d-442d-b148-897b730adfb4']],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          group: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Group Name',
                jsonSchemaExamples: ['Engineering'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          group: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Group Name',
                jsonSchemaExamples: ['Engineering'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
