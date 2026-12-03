import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ 'user-companyID': v.pipe(v.number(), v.integer()) }))
    .output(v.array(UserCompanyNameListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCompanyItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(UserCompanyReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserCompanyItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The company name.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        public_nick_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's public nick name."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the company's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        address_main: v.optional(
          v.pipe(
            AddressSchema,
            v.description("The company's main address."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        address_postal: v.optional(
          v.pipe(
            AddressSchema,
            v.description("The company's postal address."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country as an ISO 3166-1 alpha-2 country code.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        ubo: v.optional(
          v.pipe(
            v.array(UboSchema),
            v.description(
              "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        chamber_of_commerce_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's chamber of commerce number."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        legal_form: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's legal form."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        session_timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The setting for the session timeout of the company in seconds.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit_without_confirmation_login: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The amount the company can pay in the session without asking for credentials.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the modified company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the company object's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the company object's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's display name."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The aliases of the account.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        type_of_business_entity: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of business entity.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        sector_of_industry: v.optional(
          v.pipe(
            v.string(),
            v.description('The sector of industry.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counter_bank_iban: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's other bank account IBAN, through which we verify it."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            AvatarSchema,
            v.description("The company's avatar."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        address_shipping: v.optional(
          v.pipe(
            AddressSchema,
            v.description("The company's shipping address."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        version_terms_of_service: v.optional(
          v.pipe(
            v.string(),
            v.description('The version of the terms of service accepted by the user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        directors: v.optional(
          v.pipe(
            v.array(LabelUserSchema),
            v.description("The existing bunq aliases for the company's directors."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterSchema),
            v.description(
              'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        customer: v.optional(
          v.pipe(
            CustomerSchema,
            v.description('The customer profile of the company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        customer_limit: v.optional(
          v.pipe(
            CustomerLimitSchema,
            v.description('The customer limits of the company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        billing_contract: v.optional(
          v.pipe(
            v.array(BillingContractSubscriptionSchema),
            v.description('The subscription of the company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        deny_reason: v.optional(
          v.pipe(
            v.string(),
            v.description('The user deny reason.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.array(RelationUserSchema),
            v.description('The relations for this user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        tax_resident: v.optional(
          v.pipe(
            v.array(TaxResidentSchema),
            v.description("The user's tax residence numbers for different countries."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(UserCompanyUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
