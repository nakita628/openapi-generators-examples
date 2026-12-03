import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDisableStandardsResponseSchema,
  BatchEnableStandardsResponseSchema,
  DescribeStandardsControlsResponseSchema,
  DescribeStandardsResponseSchema,
  GetEnabledStandardsResponseSchema,
  NonEmptyStringSchema,
  StandardsSubscriptionRequestSchema,
  UpdateStandardsControlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const standardsRouter = t.router({
  postStandardsDeregister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsSubscriptionArns: Schema.Array(NonEmptyStringSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(25))
            .annotate({ description: 'The ARNs of the standards subscriptions to disable.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDisableStandardsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsSubscriptionRequests: Schema.Array(StandardsSubscriptionRequestSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(25))
            .annotate({ description: 'The list of standards checks to enable.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchEnableStandardsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeStandardsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsControlsStandardsSubscriptionArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsSubscriptionArn: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeStandardsControlsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          StandardsSubscriptionArns: Schema.optionalKey(
            Schema.Array(NonEmptyStringSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(25))
              .annotate({
                description:
                  'The list of the standards subscription ARNs for the standards to retrieve.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEnabledStandardsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStandardsControlStandardsControlArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsControlArn: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          ControlStatus: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED']).annotate({
              description: 'The updated status of the security standard control.',
            }),
          ),
          DisabledReason: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
              description:
                'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateStandardsControlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
