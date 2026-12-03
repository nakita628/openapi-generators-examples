import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ itemId: z.int() }))
    .output(UserPersonReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserPersonItemId: t.procedure
    .input(
      z.object({
        itemId: z.int(),
        subscription_type: z
          .string()
          .meta({
            description: 'The subscription type the user should start on.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        first_name: z
          .string()
          .meta({ description: "The person's first name.", readOnly: false, writeOnly: false })
          .exactOptional(),
        middle_name: z
          .string()
          .meta({ description: "The person's middle name.", readOnly: false, writeOnly: false })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: "The person's last name.", readOnly: false, writeOnly: false })
          .exactOptional(),
        public_nick_name: z
          .string()
          .meta({
            description: 'The public nick name for the person.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        address_main: AddressSchema.meta({
          description: "The person's main address.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        address_postal: AddressSchema.meta({
          description: "The person's postal address.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        avatar_uuid: z
          .string()
          .meta({
            description: "The public UUID of the user's avatar.",
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        tax_resident: z
          .array(TaxResidentSchema)
          .meta({
            description: "The user's tax residence numbers for different countries.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        document_type: z
          .string()
          .meta({
            description: 'The type of identification document the person registered with.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        document_number: z
          .string()
          .meta({
            description: 'The identification document number the person registered with.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        document_country_of_issuance: z
          .string()
          .meta({
            description:
              'The country which issued the identification document the person registered with.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        document_front_attachment_id: z
          .int()
          .meta({
            description:
              'The reference to the uploaded picture/scan of the front side of the identification document.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        document_back_attachment_id: z
          .int()
          .meta({
            description:
              'The reference to the uploaded picture/scan of the back side of the identification document.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        date_of_birth: z
          .string()
          .meta({
            description: "The person's date of birth. Accepts ISO8601 date formats.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        nationality: z
          .string()
          .meta({
            description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        all_nationality: z
          .array(z.string())
          .meta({
            description: "All of the person's nationalities.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description:
              "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        gender: z
          .string()
          .meta({
            description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        sub_status: z
          .string()
          .meta({
            description:
              'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        legal_guardian_alias: PointerSchema.meta({
          description: 'The legal guardian of the user. Required for minors.',
          readOnly: false,
          writeOnly: true,
        }).exactOptional(),
        session_timeout: z
          .int()
          .meta({
            description: 'The setting for the session timeout of the user in seconds.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        daily_limit_without_confirmation_login: AmountSchema.meta({
          description: 'The amount the user can pay in the session without asking for credentials.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        display_name: z
          .string()
          .meta({
            description: 'The display name for the person.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        signup_track_type: z
          .string()
          .meta({
            description: 'The type of signup track the user is following.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        id: z
          .int()
          .meta({
            description: 'The id of the modified person object.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        created: z
          .string()
          .meta({
            description: "The timestamp of the person object's creation.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        updated: z
          .string()
          .meta({
            description: "The timestamp of the person object's last update.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        public_uuid: z
          .string()
          .meta({ description: "The person's public UUID.", readOnly: true, writeOnly: false })
          .exactOptional(),
        legal_name: z
          .string()
          .meta({ description: "The person's legal name.", readOnly: true, writeOnly: false })
          .exactOptional(),
        alias: z
          .array(PointerSchema)
          .meta({ description: 'The aliases of the user.', readOnly: true, writeOnly: false })
          .exactOptional(),
        address_shipping: AddressSchema.meta({
          description: "The person's shipping address.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        place_of_birth: z
          .string()
          .meta({ description: "The person's place of birth.", readOnly: true, writeOnly: false })
          .exactOptional(),
        country_of_birth: z
          .string()
          .meta({
            description:
              "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        avatar: AvatarSchema.meta({
          description: "The user's avatar.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        version_terms_of_service: z
          .string()
          .meta({
            description: 'The version of the terms of service accepted by the user.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        notification_filters: z
          .array(NotificationFilterSchema)
          .meta({
            description:
              'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        relations: z
          .array(RelationUserSchema)
          .meta({ description: 'The relations for this user.', readOnly: true, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(UserPersonUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
