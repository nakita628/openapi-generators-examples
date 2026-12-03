import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerSchema, PromotionalCreditSchema } from '../components'

const t = initTRPC.create()

export const promotionalCreditsRouter = t.router({
  getPromotionalCreditsAccountCreditId: t.procedure
    .input(z.object({ 'account-credit-id': z.string() }))
    .output(
      z
        .object({
          promotional_credit: PromotionalCreditSchema.meta({
            description: 'Resource object representing promotional_credit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPromotionalCredits: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1bkfc8dw2o'], deprecated: false })
          .exactOptional(),
        created_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        type: z
          .object({
            is: z
              .enum(['increment', 'decrement'])
              .meta({
                description: '* `increment` - Increment\n* `decrement` - Decrement',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['increment', 'decrement'])
              .meta({
                description: '* `increment` - Increment\n* `decrement` - Decrement',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['increment', 'decrement'])
              .meta({
                description: '* `increment` - Increment\n* `decrement` - Decrement',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['increment', 'decrement'])
              .meta({
                description: '* `increment` - Increment\n* `decrement` - Decrement',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['increment'], deprecated: false })
          .exactOptional(),
        customer_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['4gkYnd21ouvW'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  promotional_credit: PromotionalCreditSchema.meta({
                    description: 'Resource object representing promotional_credit',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionalCreditsDeduct: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          promotional_credit: PromotionalCreditSchema.meta({
            description: 'Resource object representing promotional_credit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionalCreditsSet: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          promotional_credit: PromotionalCreditSchema.meta({
            description: 'Resource object representing promotional_credit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionalCreditsAdd: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          promotional_credit: PromotionalCreditSchema.meta({
            description: 'Resource object representing promotional_credit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
