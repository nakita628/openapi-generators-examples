import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ counterpartyAccountHolderId: v.string() }))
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
    .input(v.object({ grantId: v.string() }))
    .output(GrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursements: t.procedure
    .input(v.object({ grantId: v.string() }))
    .output(DisbursementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(v.object({ grantId: v.string(), disbursementId: v.string() }))
    .output(DisbursementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(
      v.object({
        grantId: v.pipe(v.string(), v.minCodePoints(1)),
        disbursementId: v.pipe(v.string(), v.minCodePoints(1)),
        repayment: v.optional(
          v.pipe(
            DisbursementRepaymentInfoUpdateSchema,
            v.description(
              'Contains information about the basis points configured for repaying the disbursement.',
            ),
          ),
        ),
      }),
    )
    .output(DisbursementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
