import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'user-companyID': Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserCompanyNameListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCompanyItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(UserCompanyReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserCompanyItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The company name.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          public_nick_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's public nick name.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The public UUID of the company's avatar.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          address_main: Schema.optionalKey(
            AddressSchema.annotate({
              description: "The company's main address.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          address_postal: Schema.optionalKey(
            AddressSchema.annotate({
              description: "The company's postal address.",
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
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country as an ISO 3166-1 alpha-2 country code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          ubo: Schema.optionalKey(
            Schema.Array(UboSchema).annotate({
              description:
                "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          chamber_of_commerce_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's chamber of commerce number.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          legal_form: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's legal form.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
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
          session_timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The setting for the session timeout of the company in seconds.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit_without_confirmation_login: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The amount the company can pay in the session without asking for credentials.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the modified company.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the company object's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the company object's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's display name.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The aliases of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          type_of_business_entity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of business entity.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          sector_of_industry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The sector of industry.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          counter_bank_iban: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's other bank account IBAN, through which we verify it.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: "The company's avatar.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_shipping: Schema.optionalKey(
            AddressSchema.annotate({
              description: "The company's shipping address.",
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
          directors: Schema.optionalKey(
            Schema.Array(LabelUserSchema).annotate({
              description: "The existing bunq aliases for the company's directors.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          notification_filters: Schema.optionalKey(
            Schema.Array(NotificationFilterSchema).annotate({
              description:
                'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          customer: Schema.optionalKey(
            CustomerSchema.annotate({
              description: 'The customer profile of the company.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          customer_limit: Schema.optionalKey(
            CustomerLimitSchema.annotate({
              description: 'The customer limits of the company.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          billing_contract: Schema.optionalKey(
            Schema.Array(BillingContractSubscriptionSchema).annotate({
              description: 'The subscription of the company.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          deny_reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user deny reason.',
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
          tax_resident: Schema.optionalKey(
            Schema.Array(TaxResidentSchema).annotate({
              description: "The user's tax residence numbers for different countries.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserCompanyUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
