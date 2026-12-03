import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddressSchema,
  AmountSchema,
  AvatarSchema,
  NotificationFilterSchema,
  PointerSchema,
  RelationUserSchema,
  TaxResidentSchema,
  UserPersonReadSchema,
  UserPersonUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userPersonRouter = t.router({
  getUserPersonItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(UserPersonReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserPersonItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()),
          subscription_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subscription type the user should start on.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's first name.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          middle_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's middle name.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's last name.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          public_nick_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The public nick name for the person.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          address_main: Schema.optionalKey(
            AddressSchema.annotate({
              description: "The person's main address.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          address_postal: Schema.optionalKey(
            AddressSchema.annotate({
              description: "The person's postal address.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The public UUID of the user's avatar.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          tax_resident: Schema.optionalKey(
            Schema.Array(TaxResidentSchema).annotate({
              description: "The user's tax residence numbers for different countries.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          document_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of identification document the person registered with.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          document_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identification document number the person registered with.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          document_country_of_issuance: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The country which issued the identification document the person registered with.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          document_front_attachment_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The reference to the uploaded picture/scan of the front side of the identification document.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          document_back_attachment_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The reference to the uploaded picture/scan of the back side of the identification document.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          date_of_birth: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's date of birth. Accepts ISO8601 date formats.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          nationality: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          all_nationality: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "All of the person's nationalities.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          gender: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          legal_guardian_alias: Schema.optionalKey(
            PointerSchema.annotate({
              description: 'The legal guardian of the user. Required for minors.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          session_timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The setting for the session timeout of the user in seconds.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit_without_confirmation_login: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The amount the user can pay in the session without asking for credentials.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name for the person.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          signup_track_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of signup track the user is following.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the modified person object.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the person object's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the person object's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          legal_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's legal name.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The aliases of the user.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_shipping: Schema.optionalKey(
            AddressSchema.annotate({
              description: "The person's shipping address.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          place_of_birth: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's place of birth.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          country_of_birth: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: "The user's avatar.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          version_terms_of_service: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The version of the terms of service accepted by the user.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          notification_filters: Schema.optionalKey(
            Schema.Array(NotificationFilterSchema).annotate({
              description:
                'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(RelationUserSchema).annotate({
              description: 'The relations for this user.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPersonUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
