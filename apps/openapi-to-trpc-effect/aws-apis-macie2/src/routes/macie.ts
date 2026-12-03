import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableMacieResponseSchema,
  EnableMacieResponseSchema,
  GetMacieSessionResponseSchema,
  UpdateMacieSessionResponseSchema,
  UpdateMemberSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const macieRouter = t.router({
  getMacie: t.procedure
    .output(Schema.toStandardSchemaV1(GetMacieSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMacie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            }),
          ),
          findingPublishingFrequency: Schema.optionalKey(
            Schema.Literals(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']).annotate({
              description:
                'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['PAUSED', 'ENABLED']).annotate({
              description: 'The status of an Amazon Macie account. Valid values are:',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableMacieResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMacie: t.procedure
    .output(Schema.toStandardSchemaV1(DisableMacieResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMacie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          findingPublishingFrequency: Schema.optionalKey(
            Schema.Literals(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']).annotate({
              description:
                'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['PAUSED', 'ENABLED']).annotate({
              description: 'The status of an Amazon Macie account. Valid values are:',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMacieSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMacieMembersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals(['PAUSED', 'ENABLED']).annotate({
            description: 'The status of an Amazon Macie account. Valid values are:',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMemberSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
