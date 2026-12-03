import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BankAccountBaseSchema,
  BankAccountSchema,
  BankAccountVerifySchema,
  BankDeletionSchema,
  BankIdSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../components'

const t = initTRPC.create()

export const bankAccountsRouter = t.router({
  postBankAccountsBankIdVerify: t.procedure
    .input(z.object({ bank_id: BankIdSchema, body: BankAccountVerifySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccountsBankId: t.procedure.input(z.object({ bank_id: BankIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBankAccountsBankId: t.procedure
    .input(z.object({ bank_id: BankIdSchema }))
    .output(BankDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccounts: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.xor([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z.array(z.string()).exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(BankAccountSchema)
            .meta({ description: 'list of bank_accounts' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccounts: t.procedure.input(BankAccountBaseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
