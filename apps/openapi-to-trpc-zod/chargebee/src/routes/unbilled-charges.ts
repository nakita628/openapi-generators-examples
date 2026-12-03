import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EstimateSchema, InvoiceSchema, UnbilledChargeSchema } from '../components'

const t = initTRPC.create()

export const unbilledChargesRouter = t.router({
  postUnbilledChargesUnbilledChargeIdDelete: t.procedure
    .input(z.object({ 'unbilled-charge-id': z.string() }))
    .output(
      z
        .object({
          unbilled_charge: UnbilledChargeSchema.meta({
            description: 'Resource object representing unbilled_charge\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnbilledChargesInvoiceNowEstimate: t.procedure
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnbilledChargesInvoiceUnbilledCharges: t.procedure
    .output(
      z
        .object({
          invoices: z
            .array(InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }))
            .meta({ description: 'Resource object representing invoice\n', examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnbilledCharges: t.procedure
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
        include_deleted: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        is_voided: z
          .boolean()
          .default(false)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        subscription_id: z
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
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['5hjdk8nOpd0b12'], deprecated: false })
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
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['5hjdk8nOpd0b12'], deprecated: false })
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
                  unbilled_charge: UnbilledChargeSchema.meta({
                    description: 'Resource object representing unbilled_charge',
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
  postUnbilledCharges: t.procedure
    .output(
      z
        .object({
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
