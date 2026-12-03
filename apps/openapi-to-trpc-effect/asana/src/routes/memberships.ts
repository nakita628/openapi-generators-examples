import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMembershipRequestSchema,
  EmptyResponseSchema,
  MembershipCompactSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const membershipsRouter = t.router({
  getMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          parent: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          resource_subtype: Schema.optionalKey(Schema.Literal('project_membership')),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.Literals(['offset', 'path', 'uri']))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(MembershipCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          data: Schema.optionalKey(CreateMembershipRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(MembershipResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembershipsMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(MembershipResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembershipsMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          data: Schema.optionalKey(MembershipRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(MembershipResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembershipsMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
