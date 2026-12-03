import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateSavingsPlanResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateSavingsPlanRouter = t.router({
  postCreateSavingsPlan: t.procedure
    .input(
      z.object({
        savingsPlanOfferingId: z.string().meta({ description: 'The ID of the offering.' }),
        commitment: z
          .string()
          .meta({
            description:
              'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
          }),
        upfrontPaymentAmount: z
          .string()
          .meta({
            description:
              'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
          })
          .exactOptional(),
        purchaseTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'One or more tags.' })
          .exactOptional(),
      }),
    )
    .output(CreateSavingsPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
