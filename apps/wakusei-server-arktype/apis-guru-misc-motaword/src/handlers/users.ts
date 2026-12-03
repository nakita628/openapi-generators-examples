import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  BillingAddressSchema,
  EmailSchema,
  LanguagePairSchema,
  OperationStatusSchema,
  ProfileSurveySchema,
  SocialMediaSchema,
  TagSchema,
  UserGroupSchema,
  UserLinksSchema,
  UserListSchema,
  UserSchema,
  VendorTagSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['User'],
    summary: 'Get a list of platform users',
    description: 'Get a list of platform users',
    successDescription: 'User list',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'user_type?': type("'vendor' | 'all'"),
      'search?': type('string'),
      'email?': type('string'),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['User'],
    summary: 'Create a new user',
    description: 'Create a new platform user',
    successDescription: 'Created user',
  })
  .input(
    type({
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing?': BillingAddressSchema,
      'birthday?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'can_work_manual_files?': type('boolean').describe('\\@deprecated. use `vendor` key'),
      'city?': type('string').describe('\\@deprecated. use mailing or billing key.'),
      'client?': type({
        'corporate?': type({
          'email?': 'string',
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'logo?': 'string',
          'name?': 'string',
          'phone_number?': 'string',
        }),
        'nps?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'subjects?': type({
          '[string]': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
      'corporate_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'country?': type('string').describe('\\@deprecated. use mailing or billing key.'),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix epoch time'),
      'do_not_contact?': type('boolean'),
      'email?': type('string'),
      'first_name?': type('string'),
      'has_pwd?': type('boolean'),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'is_client?': type('boolean'),
      'is_developer?': type('boolean'),
      'is_proofreader?': type('boolean').describe('\\@deprecated. use `vendor` key'),
      'is_prospect?': type('boolean'),
      'is_sales_person?': type('boolean'),
      'is_vendor?': type('boolean'),
      'language_pairs?': type(LanguagePairSchema)
        .array()
        .describe('\\@deprecated. use `vendor` key'),
      'last_name?': type('string'),
      'last_seen_online_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix epoch time'),
      'links?': UserLinksSchema,
      'locale?': type('string').describe('User Locale'),
      'mailing?': AddressSchema,
      'name?': type('string'),
      'native_language?': type('string').describe('\\@deprecated. Native language of user'),
      'nps?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('\\@deprecated. use /stats endpoint for the current nps value.'),
      'phone_number?': type('string'),
      'profile_picture_path?': type('string'),
      'social_media?': SocialMediaSchema,
      'state?': type('string').describe('\\@deprecated. use mailing or billing key.'),
      'status?': type('string'),
      'street?': type('string').describe('\\@deprecated. use mailing or billing key.'),
      'timezone?': type('string'),
      'tms_user_name?': type('string').describe('\\@deprecated. use `vendor` key'),
      'user_groups?': type(UserGroupSchema).array(),
      'vendor?': type({
        'can_work_manual_files?': 'boolean',
        'email_open_rate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'is_frozen?': 'boolean',
        'is_proofreader?': 'boolean',
        'language_pairs?': type(LanguagePairSchema).array(),
        'native_language?': type('string').describe('Native language of user'),
        'pam_tqs?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'paypal_email?': 'string',
        'profile_survey?': ProfileSurveySchema.describe('Vendor Profile Survey answers'),
        'require_1099?': 'boolean',
        'tags?': type(TagSchema).array(),
        'tms_user_name?': 'string',
        'vendor_type?': 'string',
      }),
      'zip_code?': type('string').describe(
        '\\@deprecated. use mailing or billing key. new key name is "zip".',
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersAvailableVendors = os
  .route({
    method: 'POST',
    path: '/users/available-vendors',
    tags: ['Vendor'],
    summary: 'Get a list of vendors available for the criteria given',
    description: 'Get a list of vendors available for the criteria given',
    successDescription: 'User list',
  })
  .input(
    type({
      'with[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'user'[]"),
      'corporateId?': type('number').describe(
        'Corporate account ID to filter for vendor authorization',
      ),
      'manualWorkPermission?': type('boolean').describe(
        'Filter vendors for manual work permission',
      ),
      'sourceLanguage?': type('string').describe('Source language code'),
      'targetLanguages?': type('string[]').describe('List of target language codes.'),
      'types?': type("'translator' | 'proofreader' | 'both'")
        .array()
        .describe('List of vendor types'),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersFilter = os
  .route({
    method: 'POST',
    path: '/users/filter',
    tags: ['User'],
    summary: 'Filter vendors based on provided parameters',
    description: 'Get a list of vendors available for the criteria given',
    successDescription: 'Successful response User List',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order_by?': type('string'),
      'order?': type('string'),
      'clients?': type('number.integer[]'),
      'communication_channel?': type('string[]'),
      'corporate_ids_for_auth?': type('number.integer[]'),
      'corporates?': type('number.integer[]'),
      'country?': type('string[]'),
      'created_at?': type('string'),
      'current_services?': type('string[]'),
      'daily_proofreading_capacity?': type('number.integer'),
      'daily_translation_capacity?': type('number.integer'),
      'destination_languages?': type('number.integer[]'),
      'dtp_software?': type('string[]'),
      'email_address?': type('string'),
      'experience?': type('string[]'),
      'first_name?': type('string'),
      'id?': type('number.integer[]'),
      'is_certified_translator?': type('boolean'),
      'is_sworn_translator?': type('boolean'),
      'language_pairs?': type('number.integer[][]'),
      'last_name?': type('string'),
      'last_online?': type('string'),
      'last_worked?': type('string'),
      'memoq?': type('number.integer'),
      'memsource?': type('number.integer'),
      'min_tqs?': type('number'),
      'omegat?': type('number.integer'),
      'project_count?': type('number.integer'),
      'proofreader_experience?': type('number.integer'),
      'provides_creative_writing_service?': type('boolean'),
      'provides_postedit_service?': type('boolean'),
      'quote_file_subjects?': type('string[]'),
      'reference?': type('string'),
      'sdl_trados?': type('number.integer'),
      'search?': type('string'),
      'skype_id?': type('string'),
      'smartcat?': type('number.integer'),
      'smartling?': type('number.integer'),
      'source_languages?': type('number.integer[]'),
      'specialization?': type('string[]'),
      'status?': type('string[]'),
      'subtitle_edit?': type('number.integer'),
      'subtitle_workshop?': type('number.integer'),
      'translator_association?': type('string'),
      'transsuite_2000?': type('number.integer'),
      'user_working_timezone?': type('string[]'),
      'vendor_profile_lsp?': type('string'),
      'vendor_tags?': type('string[]'),
      'vendor_type?': type('string[]'),
      'vendor_working_timezone?': type('string[]'),
      'word_count?': type('number.integer'),
      'wordbee?': type('number.integer'),
      'wordfast?': type('number.integer'),
      'work_type?': type('string'),
      'work_with?': type('string'),
      'working_as?': type('string[]'),
      'xbench?': type('number.integer'),
      'xtm?': type('number.integer'),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSendPasswordReminder = os
  .route({
    method: 'POST',
    path: '/users/send-password-reminder',
    tags: ['User'],
    summary: "Sends password reset email to the user's registered email address",
    successDescription: 'Successful operation',
  })
  .input(EmailSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTags = os
  .route({
    method: 'GET',
    path: '/users/tags',
    tags: ['User'],
    summary: 'Returns all vendor tags for vendors filter',
    description: 'Returns all vendor tags for vendors filter',
    successDescription: 'Successful response tag list',
  })
  .output(type(VendorTagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
