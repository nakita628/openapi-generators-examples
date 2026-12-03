import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreditUnitSchema } from '../components'

const t = initTRPC.create()

export const creditUnitsRouter = t.router({
  getCreditUnits: t.procedure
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
        status: z
          .object({
            is: z
              .enum(['active', 'archived'])
              .meta({
                description:
                  '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['active', 'archived'])
              .meta({
                description:
                  '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['active'], deprecated: false })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['ai-tokens'], deprecated: false })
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
                  credit_unit: CreditUnitSchema.meta({
                    description: 'Resource object representing credit_unit',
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
  postCreditUnits: t.procedure
    .output(
      z
        .object({
          credit_unit: CreditUnitSchema.meta({
            description: 'Resource object representing credit unit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdArchiveCommand: t.procedure
    .input(z.object({ 'credit-unit-id': z.string() }))
    .output(
      z
        .object({
          credit_unit: CreditUnitSchema.meta({
            description: 'Resource object representing credit unit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitId: t.procedure
    .input(z.object({ 'credit-unit-id': z.string() }))
    .output(
      z
        .object({
          credit_unit: CreditUnitSchema.meta({
            description: 'Resource object representing credit unit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdReactivateCommand: t.procedure
    .input(z.object({ 'credit-unit-id': z.string() }))
    .output(
      z
        .object({
          credit_unit: CreditUnitSchema.meta({
            description: 'Resource object representing credit unit\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
