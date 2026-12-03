import { os } from '@orpc/server'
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

export const getUserCompanyUserCompanyIDName = os
  .route({
    method: 'GET',
    path: '/user-company/{user-companyID}/name',
    tags: ['name'],
    description: 'Return all the known (trade) names for a specific user company.',
    successDescription:
      'Endpoint for getting all the known (trade) names for a user company. This is needed for updating the user name, as we only accept legal or trade names.',
  })
  .input(
    v.object({
      'user-companyID': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UserCompanyNameListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserCompanyItemId = os
  .route({
    method: 'GET',
    path: '/user-company/{itemId}',
    tags: ['user-company'],
    description: 'Get a specific company.',
    successDescription:
      'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(UserCompanyReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserCompanyItemId = os
  .route({
    method: 'PUT',
    path: '/user-company/{itemId}',
    tags: ['user-company'],
    description: "Modify a specific company's data.",
    successDescription:
      'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      address_main: v.optional(AddressSchema),
      address_postal: v.optional(AddressSchema),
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
      daily_limit_without_confirmation_login: v.optional(AmountSchema),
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
      avatar: v.optional(AvatarSchema),
      address_shipping: v.optional(AddressSchema),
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
      customer: v.optional(CustomerSchema),
      customer_limit: v.optional(CustomerLimitSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
