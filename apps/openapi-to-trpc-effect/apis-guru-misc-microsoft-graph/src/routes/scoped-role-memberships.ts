import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphScopedRoleMembershipCollectionResponseSchema,
  MicrosoftGraphScopedRoleMembershipSchema,
} from '../components'

const t = initTRPC.create()

export const scopedRoleMembershipsRouter = t.router({
  getScopedRoleMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'administrativeUnitId',
                'administrativeUnitId desc',
                'roleId',
                'roleId desc',
                'roleMemberInfo',
                'roleMemberInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphScopedRoleMembershipCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScopedRoleMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphScopedRoleMembershipSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphScopedRoleMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopedRoleMembershipsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'scopedRoleMembership-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphScopedRoleMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'scopedRoleMembership-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'scopedRoleMembership-id': Schema.String,
          body: MicrosoftGraphScopedRoleMembershipSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphScopedRoleMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
