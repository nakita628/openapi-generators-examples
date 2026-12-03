import { os } from '@orpc/server'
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
    z.object({
      'user-companyID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UserCompanyNameListingSchema))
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
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z
        .string()
        .meta({ description: 'The company name.', readOnly: false, writeOnly: false })
        .exactOptional(),
      public_nick_name: z
        .string()
        .meta({ description: "The company's public nick name.", readOnly: false, writeOnly: false })
        .exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: "The public UUID of the company's avatar.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      address_main: AddressSchema.exactOptional(),
      address_postal: AddressSchema.exactOptional(),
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
      daily_limit_without_confirmation_login: AmountSchema.exactOptional(),
      id: z
        .int()
        .meta({ description: 'The id of the modified company.', readOnly: true, writeOnly: false })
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
      avatar: AvatarSchema.exactOptional(),
      address_shipping: AddressSchema.exactOptional(),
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
      customer: CustomerSchema.exactOptional(),
      customer_limit: CustomerLimitSchema.exactOptional(),
      billing_contract: z
        .array(BillingContractSubscriptionSchema)
        .meta({ description: 'The subscription of the company.', readOnly: true, writeOnly: false })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
