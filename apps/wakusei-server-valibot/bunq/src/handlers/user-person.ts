import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      subscription_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The subscription type the user should start on.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      first_name: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's first name."),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      middle_name: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's middle name."),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      last_name: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's last name."),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      public_nick_name: v.optional(
        v.pipe(
          v.string(),
          v.description('The public nick name for the person.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      address_main: v.optional(AddressSchema),
      address_postal: v.optional(AddressSchema),
      avatar_uuid: v.optional(
        v.pipe(
          v.string(),
          v.description("The public UUID of the user's avatar."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      tax_resident: v.optional(
        v.pipe(
          v.array(TaxResidentSchema),
          v.description("The user's tax residence numbers for different countries."),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      document_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of identification document the person registered with.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      document_number: v.optional(
        v.pipe(
          v.string(),
          v.description('The identification document number the person registered with.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      document_country_of_issuance: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The country which issued the identification document the person registered with.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      document_front_attachment_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The reference to the uploaded picture/scan of the front side of the identification document.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      document_back_attachment_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The reference to the uploaded picture/scan of the back side of the identification document.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      date_of_birth: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's date of birth. Accepts ISO8601 date formats."),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      nationality: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's nationality. Formatted as a SO 3166-1 alpha-2 country code."),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      all_nationality: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description("All of the person's nationalities."),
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
      gender: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
          ),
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
      legal_guardian_alias: v.optional(PointerSchema),
      session_timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The setting for the session timeout of the user in seconds.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      daily_limit_without_confirmation_login: v.optional(AmountSchema),
      display_name: v.optional(
        v.pipe(
          v.string(),
          v.description('The display name for the person.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      ),
      signup_track_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of signup track the user is following.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the modified person object.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      created: v.optional(
        v.pipe(
          v.string(),
          v.description("The timestamp of the person object's creation."),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      updated: v.optional(
        v.pipe(
          v.string(),
          v.description("The timestamp of the person object's last update."),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      public_uuid: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's public UUID."),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      legal_name: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's legal name."),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      alias: v.optional(
        v.pipe(
          v.array(PointerSchema),
          v.description('The aliases of the user.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      address_shipping: v.optional(AddressSchema),
      place_of_birth: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's place of birth."),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      country_of_birth: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
          ),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      avatar: v.optional(AvatarSchema),
      version_terms_of_service: v.optional(
        v.pipe(
          v.string(),
          v.description('The version of the terms of service accepted by the user.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      ),
      notification_filters: v.optional(
        v.pipe(
          v.array(NotificationFilterSchema),
          v.description(
            'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
          ),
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
    }),
  )
  .output(UserPersonUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
