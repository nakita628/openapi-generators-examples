import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getUserPersonItemId = os
  .route({
    method: 'GET',
    path: '/user-person/{itemId}',
    tags: ['user-person'],
    description: 'Get a specific person.',
    successDescription:
      'With UserPerson you can retrieve information regarding the authenticated UserPerson and update specific fields.<br/><br/>Notification filters can be set on a UserPerson level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(UserPersonReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserPersonItemId = os
  .route({
    method: 'PUT',
    path: '/user-person/{itemId}',
    tags: ['user-person'],
    description: "Modify a specific person object's data.",
    successDescription:
      'With UserPerson you can retrieve information regarding the authenticated UserPerson and update specific fields.<br/><br/>Notification filters can be set on a UserPerson level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'address_main?': AddressSchema,
      'address_postal?': AddressSchema,
      'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
      'avatar?': AvatarSchema,
      'avatar_uuid?': type('string').describe("The public UUID of the user's avatar."),
      'country_of_birth?': type('string').describe(
        "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
      ),
      'created?': type('string').describe("The timestamp of the person object's creation."),
      'daily_limit_without_confirmation_login?': AmountSchema,
      'date_of_birth?': type('string').describe(
        "The person's date of birth. Accepts ISO8601 date formats.",
      ),
      'display_name?': type('string').describe('The display name for the person.'),
      'document_back_attachment_id?': type('number.integer').describe(
        'The reference to the uploaded picture/scan of the back side of the identification document.',
      ),
      'document_country_of_issuance?': type('string').describe(
        'The country which issued the identification document the person registered with.',
      ),
      'document_front_attachment_id?': type('number.integer').describe(
        'The reference to the uploaded picture/scan of the front side of the identification document.',
      ),
      'document_number?': type('string').describe(
        'The identification document number the person registered with.',
      ),
      'document_type?': type('string').describe(
        'The type of identification document the person registered with.',
      ),
      'first_name?': type('string').describe("The person's first name."),
      'gender?': type('string').describe("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
      'id?': type('number.integer').describe('The id of the modified person object.'),
      'language?': type('string').describe(
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      'last_name?': type('string').describe("The person's last name."),
      'legal_guardian_alias?': PointerSchema,
      'legal_name?': type('string').describe("The person's legal name."),
      'middle_name?': type('string').describe("The person's middle name."),
      'nationality?': type('string').describe(
        "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
      ),
      'notification_filters?': type(NotificationFilterSchema)
        .array()
        .describe(
          'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
        ),
      'place_of_birth?': type('string').describe("The person's place of birth."),
      'public_nick_name?': type('string').describe('The public nick name for the person.'),
      'public_uuid?': type('string').describe("The person's public UUID."),
      'region?': type('string').describe(
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
      'session_timeout?': type('number.integer').describe(
        'The setting for the session timeout of the user in seconds.',
      ),
      'signup_track_type?': type('string').describe(
        'The type of signup track the user is following.',
      ),
      'status?': type('string').describe(
        'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
      ),
      'sub_status?': type('string').describe(
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      ),
      'subscription_type?': type('string').describe(
        'The subscription type the user should start on.',
      ),
      'tax_resident?': type(TaxResidentSchema)
        .array()
        .describe("The user's tax residence numbers for different countries."),
      'updated?': type('string').describe("The timestamp of the person object's last update."),
      'version_terms_of_service?': type('string').describe(
        'The version of the terms of service accepted by the user.',
      ),
    }),
  )
  .output(UserPersonUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
