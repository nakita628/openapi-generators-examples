import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DisbursementRepaymentInfoUpdateSchema,
  DisbursementSchema,
  DisbursementsSchema,
  GrantInfoSchema,
  GrantSchema,
  GrantsSchema,
} from '../components'

const t = initTRPC.create()

export const grantsRouter = t.router({
  getGrants: t.procedure
    .input(z.object({ counterpartyAccountHolderId: z.string() }))
    .output(GrantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrants: t.procedure
    .input(GrantInfoSchema)
    .output(GrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantId: t.procedure
    .input(z.object({ grantId: z.string() }))
    .output(GrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursements: t.procedure
    .input(z.object({ grantId: z.string() }))
    .output(DisbursementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(z.object({ grantId: z.string(), disbursementId: z.string() }))
    .output(DisbursementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(
      z.object({
        grantId: z.string().min(1),
        disbursementId: z.string().min(1),
        repayment: DisbursementRepaymentInfoUpdateSchema.meta({
          description:
            'Contains information about the basis points configured for repaying the disbursement.',
        }).exactOptional(),
      }),
    )
    .output(DisbursementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
