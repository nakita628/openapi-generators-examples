import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      per_page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      ),
      user_type: v.optional(v.optional(v.picklist(['vendor', 'all']), 'all')),
      search: v.optional(v.string()),
      email: v.optional(v.string()),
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
    v.object({
      notify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      billing: v.optional(BillingAddressSchema),
      birthday: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      can_work_manual_files: v.optional(
        v.pipe(
          v.boolean(),
          v.description('\\@deprecated. use `vendor` key'),
          v.metadata({ deprecated: true }),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.string(),
          v.description('\\@deprecated. use mailing or billing key.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      client: v.optional(
        v.partial(
          v.object({
            corporate: v.partial(
              v.object({
                email: v.string(),
                id: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                logo: v.string(),
                name: v.string(),
                phone_number: v.string(),
              }),
            ),
            nps: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            subjects: v.record(
              v.string(),
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          }),
        ),
      ),
      corporate_id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.string(),
          v.description('\\@deprecated. use mailing or billing key.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch time'),
        ),
      ),
      do_not_contact: v.optional(v.boolean()),
      email: v.optional(v.string()),
      first_name: v.optional(v.string()),
      has_pwd: v.optional(v.boolean()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      is_client: v.optional(v.boolean()),
      is_developer: v.optional(v.boolean()),
      is_proofreader: v.optional(
        v.pipe(
          v.boolean(),
          v.description('\\@deprecated. use `vendor` key'),
          v.metadata({ deprecated: true }),
        ),
      ),
      is_prospect: v.optional(v.boolean()),
      is_sales_person: v.optional(v.boolean()),
      is_vendor: v.optional(v.boolean()),
      language_pairs: v.optional(
        v.pipe(
          v.array(LanguagePairSchema),
          v.description('\\@deprecated. use `vendor` key'),
          v.metadata({ deprecated: true }),
        ),
      ),
      last_name: v.optional(v.string()),
      last_seen_online_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch time'),
        ),
      ),
      links: v.optional(UserLinksSchema),
      locale: v.optional(v.pipe(v.string(), v.description('User Locale'))),
      mailing: v.optional(AddressSchema),
      name: v.optional(v.string()),
      native_language: v.optional(
        v.pipe(
          v.string(),
          v.description('\\@deprecated. Native language of user'),
          v.metadata({ deprecated: true }),
        ),
      ),
      nps: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('\\@deprecated. use /stats endpoint for the current nps value.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      phone_number: v.optional(v.string()),
      profile_picture_path: v.optional(v.string()),
      social_media: v.optional(SocialMediaSchema),
      state: v.optional(
        v.pipe(
          v.string(),
          v.description('\\@deprecated. use mailing or billing key.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      status: v.optional(v.string()),
      street: v.optional(
        v.pipe(
          v.string(),
          v.description('\\@deprecated. use mailing or billing key.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      timezone: v.optional(v.string()),
      tms_user_name: v.optional(
        v.pipe(
          v.string(),
          v.description('\\@deprecated. use `vendor` key'),
          v.metadata({ deprecated: true }),
        ),
      ),
      user_groups: v.optional(v.array(UserGroupSchema)),
      vendor: v.optional(
        v.partial(
          v.object({
            can_work_manual_files: v.boolean(),
            email_open_rate: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            is_frozen: v.boolean(),
            is_proofreader: v.boolean(),
            language_pairs: v.array(LanguagePairSchema),
            native_language: v.pipe(v.string(), v.description('Native language of user')),
            pam_tqs: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            paypal_email: v.string(),
            profile_survey: v.pipe(
              ProfileSurveySchema,
              v.description('Vendor Profile Survey answers'),
            ),
            require_1099: v.boolean(),
            tags: v.array(TagSchema),
            tms_user_name: v.string(),
            vendor_type: v.string(),
          }),
        ),
      ),
      zip_code: v.optional(
        v.pipe(
          v.string(),
          v.description('\\@deprecated. use mailing or billing key. new key name is "zip".'),
          v.metadata({ deprecated: true }),
        ),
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
    v.object({
      'with[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('user')),
        ),
      ),
      corporateId: v.optional(
        v.pipe(
          v.number(),
          v.description('Corporate account ID to filter for vendor authorization'),
        ),
      ),
      manualWorkPermission: v.optional(
        v.pipe(v.boolean(), v.description('Filter vendors for manual work permission')),
      ),
      sourceLanguage: v.optional(v.pipe(v.string(), v.description('Source language code'))),
      targetLanguages: v.optional(
        v.pipe(v.array(v.string()), v.description('List of target language codes.')),
      ),
      types: v.optional(
        v.pipe(
          v.array(v.picklist(['translator', 'proofreader', 'both'])),
          v.description('List of vendor types'),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      order_by: v.optional(v.string()),
      order: v.optional(v.string()),
      clients: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      communication_channel: v.optional(v.array(v.string())),
      corporate_ids_for_auth: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      corporates: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      country: v.optional(v.array(v.string())),
      created_at: v.optional(v.string()),
      current_services: v.optional(v.array(v.string())),
      daily_proofreading_capacity: v.optional(v.pipe(v.number(), v.integer())),
      daily_translation_capacity: v.optional(v.pipe(v.number(), v.integer())),
      destination_languages: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      dtp_software: v.optional(v.array(v.string())),
      email_address: v.optional(v.string()),
      experience: v.optional(v.array(v.string())),
      first_name: v.optional(v.string()),
      id: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      is_certified_translator: v.optional(v.boolean()),
      is_sworn_translator: v.optional(v.boolean()),
      language_pairs: v.optional(v.array(v.array(v.pipe(v.number(), v.integer())))),
      last_name: v.optional(v.string()),
      last_online: v.optional(v.string()),
      last_worked: v.optional(v.string()),
      memoq: v.optional(v.pipe(v.number(), v.integer())),
      memsource: v.optional(v.pipe(v.number(), v.integer())),
      min_tqs: v.optional(v.number()),
      omegat: v.optional(v.pipe(v.number(), v.integer())),
      project_count: v.optional(v.pipe(v.number(), v.integer())),
      proofreader_experience: v.optional(v.pipe(v.number(), v.integer())),
      provides_creative_writing_service: v.optional(v.boolean()),
      provides_postedit_service: v.optional(v.boolean()),
      quote_file_subjects: v.optional(v.array(v.string())),
      reference: v.optional(v.string()),
      sdl_trados: v.optional(v.pipe(v.number(), v.integer())),
      search: v.optional(v.string()),
      skype_id: v.optional(v.string()),
      smartcat: v.optional(v.pipe(v.number(), v.integer())),
      smartling: v.optional(v.pipe(v.number(), v.integer())),
      source_languages: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      specialization: v.optional(v.array(v.string())),
      status: v.optional(v.array(v.string())),
      subtitle_edit: v.optional(v.pipe(v.number(), v.integer())),
      subtitle_workshop: v.optional(v.pipe(v.number(), v.integer())),
      translator_association: v.optional(v.string()),
      transsuite_2000: v.optional(v.pipe(v.number(), v.integer())),
      user_working_timezone: v.optional(v.array(v.string())),
      vendor_profile_lsp: v.optional(v.string()),
      vendor_tags: v.optional(v.array(v.string())),
      vendor_type: v.optional(v.array(v.string())),
      vendor_working_timezone: v.optional(v.array(v.string())),
      word_count: v.optional(v.pipe(v.number(), v.integer())),
      wordbee: v.optional(v.pipe(v.number(), v.integer())),
      wordfast: v.optional(v.pipe(v.number(), v.integer())),
      work_type: v.optional(v.string()),
      work_with: v.optional(v.string()),
      working_as: v.optional(v.array(v.string())),
      xbench: v.optional(v.pipe(v.number(), v.integer())),
      xtm: v.optional(v.pipe(v.number(), v.integer())),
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
  .output(v.array(VendorTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
