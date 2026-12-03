import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ApplicationRequestSchema,
  ApplicationSchema,
  GroupMembershipCriteriaSchema,
  PagedListResponseSchema,
  TierListResponseSchema,
  TierSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          cursor: Schema.optionalKey(Schema.String),
          start_time: Schema.optionalKey(Schema.Number),
          end_time: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsApplications: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsIdTiers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TierListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsApplicationsIdTiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          group_membership_criteria: Schema.optionalKey(
            Schema.Array(GroupMembershipCriteriaSchema),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsIdTiersTierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, 'tier-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TierSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsIdTiersTierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, 'tier-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsTiersTierId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'tier-id': Schema.String })))
    .output(Schema.toStandardSchemaV1(TierSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
