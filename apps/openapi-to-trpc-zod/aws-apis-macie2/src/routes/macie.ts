import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DisableMacieResponseSchema,
  EnableMacieResponseSchema,
  GetMacieSessionResponseSchema,
  UpdateMacieSessionResponseSchema,
  UpdateMemberSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const macieRouter = t.router({
  getMacie: t.procedure.output(GetMacieSessionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMacie: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        findingPublishingFrequency: z
          .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
          .meta({
            description:
              'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
          })
          .exactOptional(),
        status: z
          .enum(['PAUSED', 'ENABLED'])
          .meta({ description: 'The status of an Amazon Macie account. Valid values are:' })
          .exactOptional(),
      }),
    )
    .output(EnableMacieResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMacie: t.procedure.output(DisableMacieResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMacie: t.procedure
    .input(
      z.object({
        findingPublishingFrequency: z
          .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
          .meta({
            description:
              'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
          })
          .exactOptional(),
        status: z
          .enum(['PAUSED', 'ENABLED'])
          .meta({ description: 'The status of an Amazon Macie account. Valid values are:' })
          .exactOptional(),
      }),
    )
    .output(UpdateMacieSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMacieMembersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z
          .enum(['PAUSED', 'ENABLED'])
          .meta({ description: 'The status of an Amazon Macie account. Valid values are:' }),
      }),
    )
    .output(UpdateMemberSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
