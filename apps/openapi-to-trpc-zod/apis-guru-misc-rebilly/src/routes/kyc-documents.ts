import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddressMatchesSchema, IdentityMatchesSchema, KycDocument2Schema } from '../components'

const t = initTRPC.create()

export const kycDocumentsRouter = t.router({
  getKycDocuments: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(KycDocument2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocuments: t.procedure
    .input(KycDocument2Schema)
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKycDocumentsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(KycDocument2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKycDocumentsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        body: KycDocument2Schema,
      }),
    )
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdAcceptance: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdMatches: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        body: z.union([IdentityMatchesSchema, AddressMatchesSchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdRejection: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        message: z
          .string()
          .meta({
            description: 'The rejection message.',
            examples: ['Provided document is unreadable'],
          })
          .exactOptional(),
        type: z
          .enum([
            'document-unreadable',
            'document-expired',
            'document-not-matching',
            'underage-person',
            'other',
          ])
          .exactOptional(),
      }),
    )
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdReview: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
