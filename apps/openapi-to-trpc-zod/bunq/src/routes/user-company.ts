import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressSchema,
  AmountSchema,
  AvatarSchema,
  BillingContractSubscriptionSchema,
  CustomerLimitSchema,
  CustomerSchema,
  LabelUserSchema,
  NotificationFilterSchema,
  PointerSchema,
  RelationUserSchema,
  TaxResidentSchema,
  UboSchema,
  UserCompanyNameListingSchema,
  UserCompanyReadSchema,
  UserCompanyUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userCompanyRouter = t.router({
  getUserCompanyUserCompanyIDName: t.procedure
    .input(z.object({ 'user-companyID': z.int() }))
    .output(z.array(UserCompanyNameListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCompanyItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(UserCompanyReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserCompanyItemId: t.procedure
    .input(
      z.object({
        itemId: z.int(),
        name: z
          .string()
          .meta({ description: 'The company name.', readOnly: false, writeOnly: false })
          .exactOptional(),
        public_nick_name: z
          .string()
          .meta({
            description: "The company's public nick name.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        avatar_uuid: z
          .string()
          .meta({
            description: "The public UUID of the company's avatar.",
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        address_main: AddressSchema.meta({
          description: "The company's main address.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        address_postal: AddressSchema.meta({
          description: "The company's postal address.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        country: z
          .string()
          .meta({
            description: 'The country as an ISO 3166-1 alpha-2 country code.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        ubo: z
          .array(UboSchema)
          .meta({
            description:
              "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        chamber_of_commerce_number: z
          .string()
          .meta({
            description: "The company's chamber of commerce number.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        legal_form: z
          .string()
          .meta({ description: "The company's legal form.", readOnly: false, writeOnly: false })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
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
        session_timeout: z
          .int()
          .meta({
            description: 'The setting for the session timeout of the company in seconds.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        daily_limit_without_confirmation_login: AmountSchema.meta({
          description:
            'The amount the company can pay in the session without asking for credentials.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        id: z
          .int()
          .meta({
            description: 'The id of the modified company.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        created: z
          .string()
          .meta({
            description: "The timestamp of the company object's creation.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        updated: z
          .string()
          .meta({
            description: "The timestamp of the company object's last update.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        public_uuid: z
          .string()
          .meta({ description: "The company's public UUID.", readOnly: true, writeOnly: false })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: "The company's display name.", readOnly: true, writeOnly: false })
          .exactOptional(),
        alias: z
          .array(PointerSchema)
          .meta({ description: 'The aliases of the account.', readOnly: true, writeOnly: false })
          .exactOptional(),
        type_of_business_entity: z
          .string()
          .meta({ description: 'The type of business entity.', readOnly: true, writeOnly: false })
          .exactOptional(),
        sector_of_industry: z
          .string()
          .meta({ description: 'The sector of industry.', readOnly: true, writeOnly: false })
          .exactOptional(),
        counter_bank_iban: z
          .string()
          .meta({
            description: "The company's other bank account IBAN, through which we verify it.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        avatar: AvatarSchema.meta({
          description: "The company's avatar.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        address_shipping: AddressSchema.meta({
          description: "The company's shipping address.",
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
        directors: z
          .array(LabelUserSchema)
          .meta({
            description: "The existing bunq aliases for the company's directors.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        notification_filters: z
          .array(NotificationFilterSchema)
          .meta({
            description:
              'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        customer: CustomerSchema.meta({
          description: 'The customer profile of the company.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        customer_limit: CustomerLimitSchema.meta({
          description: 'The customer limits of the company.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        billing_contract: z
          .array(BillingContractSubscriptionSchema)
          .meta({
            description: 'The subscription of the company.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        deny_reason: z
          .string()
          .meta({ description: 'The user deny reason.', readOnly: true, writeOnly: false })
          .exactOptional(),
        relations: z
          .array(RelationUserSchema)
          .meta({ description: 'The relations for this user.', readOnly: true, writeOnly: false })
          .exactOptional(),
        tax_resident: z
          .array(TaxResidentSchema)
          .meta({
            description: "The user's tax residence numbers for different countries.",
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
      }),
    )
    .output(UserCompanyUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
