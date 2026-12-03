import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  postFdxNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(FDXNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxRecipients: t.procedure
    .output(Schema.toStandardSchemaV1(GetRecipientsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxConsents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          status: Schema.optionalKey(FDXConsentGrantStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConsentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxConsentsConsentIdRevocation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FDXConsentRevocationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFdxConsentsConsentIdRevocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentId: Schema.String,
          initiator: FDXPartyTypeSchema,
          reason: FDXUpdateReasonSchema,
          otherReason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional information or description of an `OTHER` reason',
            }),
          ),
          updatedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "When the revocation was effected on the initiator's side" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FDXConsentGrantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFdxRecipientRecipientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recipientId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetRecipientResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
