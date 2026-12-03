import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FDXConsentGrantSchema,
  FDXConsentGrantStatusSchema,
  FDXConsentRevocationsSchema,
  FDXNotificationSchema,
  FDXPartyTypeSchema,
  FDXUpdateReasonSchema,
  GetConsentsResponseSchema,
  GetRecipientResponseSchema,
  GetRecipientsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const fdxRouter = t.router({
  postFdxNotifications: t.procedure.input(FDXNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFdxRecipients: t.procedure.output(GetRecipientsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFdxConsents: t.procedure
    .input(
      z.object({ customerId: z.string(), status: FDXConsentGrantStatusSchema.exactOptional() }),
    )
    .output(GetConsentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxConsentsConsentIdRevocation: t.procedure
    .input(z.object({ consentId: z.string() }))
    .output(FDXConsentRevocationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFdxConsentsConsentIdRevocation: t.procedure
    .input(
      z.object({
        consentId: z.string(),
        initiator: FDXPartyTypeSchema,
        reason: FDXUpdateReasonSchema,
        otherReason: z
          .string()
          .meta({ description: 'Additional information or description of an `OTHER` reason' })
          .exactOptional(),
        updatedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "When the revocation was effected on the initiator's side" })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxConsentsConsentId: t.procedure
    .input(z.object({ consentId: z.string() }))
    .output(FDXConsentGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxRecipientRecipientId: t.procedure
    .input(z.object({ recipientId: z.string() }))
    .output(GetRecipientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
