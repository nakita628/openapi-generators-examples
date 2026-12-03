import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateActionTargetResponseSchema,
  DeleteActionTargetResponseSchema,
  DescribeActionTargetsResponseSchema,
  NonEmptyStringSchema,
  UpdateActionTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const actionTargetsRouter = t.router({
  postActionTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The name of the custom action target. Can contain up to 20 characters.',
          }),
          Description: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The description for the custom action target.',
          }),
          Id: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateActionTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionTargetsActionTargetArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ActionTargetArn: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteActionTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActionTargetsActionTargetArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActionTargetArn: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
              description: 'The updated name of the custom action target.',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
              description: 'The updated description for the custom action target.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateActionTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTargetsGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          ActionTargetArns: Schema.optionalKey(
            Schema.Array(NonEmptyStringSchema).annotate({
              description:
                'A list of custom action target ARNs for the custom action targets to retrieve.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeActionTargetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
