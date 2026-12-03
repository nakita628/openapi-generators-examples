import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  UserBaseSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentMembersRouter = t.router({
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_member_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_member_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegmentMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_segment_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('shield_information_barrier_segment_member').annotate({
              description: 'A type of the shield barrier segment member.',
              jsonSchemaExamples: ['shield_information_barrier_segment_member'],
            }),
          ),
          shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
          shield_information_barrier_segment: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                jsonSchemaExamples: ['432554'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('shield_information_barrier_segment').annotate({
                description: 'The type of the shield barrier segment for this member.',
                jsonSchemaExamples: ['shield_information_barrier_segment'],
              }),
            ),
          }).annotate({
            description:
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          }),
          user: UserBaseSchema.annotate({
            description: 'User to which restriction will be applied.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
