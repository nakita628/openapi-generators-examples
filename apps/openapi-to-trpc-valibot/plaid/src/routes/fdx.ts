import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ customerId: v.string(), status: v.optional(FDXConsentGrantStatusSchema) }))
    .output(GetConsentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxConsentsConsentIdRevocation: t.procedure
    .input(v.object({ consentId: v.string() }))
    .output(FDXConsentRevocationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFdxConsentsConsentIdRevocation: t.procedure
    .input(
      v.object({
        consentId: v.string(),
        initiator: FDXPartyTypeSchema,
        reason: FDXUpdateReasonSchema,
        otherReason: v.optional(
          v.pipe(
            v.string(),
            v.description('Additional information or description of an `OTHER` reason'),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("When the revocation was effected on the initiator's side"),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxConsentsConsentId: t.procedure
    .input(v.object({ consentId: v.string() }))
    .output(FDXConsentGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxRecipientRecipientId: t.procedure
    .input(v.object({ recipientId: v.string() }))
    .output(GetRecipientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
