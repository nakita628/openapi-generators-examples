import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerSchema, VirtualBankAccountSchema } from '../components'

const t = initTRPC.create()

export const virtualBankAccountsRouter = t.router({
  postVirtualBankAccountsVirtualBankAccountIdDeleteLocal: t.procedure
    .input(z.object({ 'virtual-bank-account-id': z.string() }))
    .output(
      z
        .object({
          virtual_bank_account: VirtualBankAccountSchema.meta({
            description: 'Resource object representing virtual_bank_account\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualBankAccountsVirtualBankAccountIdDelete: t.procedure
    .input(z.object({ 'virtual-bank-account-id': z.string() }))
    .output(
      z
        .object({
          virtual_bank_account: VirtualBankAccountSchema.meta({
            description: 'Resource object representing virtual_bank_account\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualBankAccounts: t.procedure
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
          .meta({ examples: ['3bdjnDnsdQn'], deprecated: false })
          .exactOptional(),
        updated_at: z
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
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  virtual_bank_account: VirtualBankAccountSchema.meta({
                    description: 'Resource object representing virtual_bank_account',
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
  postVirtualBankAccounts: t.procedure
    .output(
      z
        .object({
          virtual_bank_account: VirtualBankAccountSchema.meta({
            description: 'Resource object representing virtual_bank_account\n',
          }),
          customer: CustomerSchema.meta({
            description: 'Resource object representing customer\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualBankAccountsVirtualBankAccountId: t.procedure
    .input(z.object({ 'virtual-bank-account-id': z.string() }))
    .output(
      z
        .object({
          virtual_bank_account: VirtualBankAccountSchema.meta({
            description: 'Resource object representing virtual_bank_account\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualBankAccountsCreateUsingPermanentToken: t.procedure
    .output(
      z
        .object({
          virtual_bank_account: VirtualBankAccountSchema.meta({
            description: 'Resource object representing virtual_bank_account\n',
          }),
          customer: CustomerSchema.meta({
            description: 'Resource object representing customer\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
