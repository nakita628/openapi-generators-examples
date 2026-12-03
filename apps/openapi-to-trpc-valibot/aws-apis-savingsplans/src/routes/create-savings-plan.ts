import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateSavingsPlanResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateSavingsPlanRouter = t.router({
  postCreateSavingsPlan: t.procedure
    .input(
      v.object({
        savingsPlanOfferingId: v.pipe(v.string(), v.description('The ID of the offering.')),
        commitment: v.pipe(
          v.string(),
          v.description(
            'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
          ),
        ),
        upfrontPaymentAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
            ),
          ),
        ),
        purchaseTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('One or more tags.')),
        ),
      }),
    )
    .output(CreateSavingsPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
