import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      user_type: z.enum(['vendor', 'all']).default('all').exactOptional(),
      search: z.string().exactOptional(),
      email: z.string().exactOptional(),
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
    z.object({
      notify: z.stringbool().exactOptional(),
      billing: BillingAddressSchema.exactOptional(),
      birthday: z.iso.date().exactOptional(),
      can_work_manual_files: z
        .boolean()
        .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
        .exactOptional(),
      city: z
        .string()
        .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
        .exactOptional(),
      client: z
        .object({
          corporate: z
            .object({
              email: z.string().exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .exactOptional(),
              logo: z.string().exactOptional(),
              name: z.string().exactOptional(),
              phone_number: z.string().exactOptional(),
            })
            .exactOptional(),
          nps: z.float32().exactOptional(),
          subjects: z
            .record(
              z.string(),
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            )
            .exactOptional(),
        })
        .exactOptional(),
      corporate_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      country: z
        .string()
        .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix epoch time' })
        .exactOptional(),
      do_not_contact: z.boolean().exactOptional(),
      email: z.string().exactOptional(),
      first_name: z.string().exactOptional(),
      has_pwd: z.boolean().exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      is_client: z.boolean().exactOptional(),
      is_developer: z.boolean().exactOptional(),
      is_proofreader: z
        .boolean()
        .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
        .exactOptional(),
      is_prospect: z.boolean().exactOptional(),
      is_sales_person: z.boolean().exactOptional(),
      is_vendor: z.boolean().exactOptional(),
      language_pairs: z
        .array(LanguagePairSchema)
        .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
        .exactOptional(),
      last_name: z.string().exactOptional(),
      last_seen_online_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix epoch time' })
        .exactOptional(),
      links: UserLinksSchema.exactOptional(),
      locale: z.string().meta({ description: 'User Locale' }).exactOptional(),
      mailing: AddressSchema.exactOptional(),
      name: z.string().exactOptional(),
      native_language: z
        .string()
        .meta({ description: '\\@deprecated. Native language of user', deprecated: true })
        .exactOptional(),
      nps: z
        .float32()
        .meta({
          description: '\\@deprecated. use /stats endpoint for the current nps value.',
          deprecated: true,
        })
        .exactOptional(),
      phone_number: z.string().exactOptional(),
      profile_picture_path: z.string().exactOptional(),
      social_media: SocialMediaSchema.exactOptional(),
      state: z
        .string()
        .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
        .exactOptional(),
      status: z.string().exactOptional(),
      street: z
        .string()
        .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
        .exactOptional(),
      timezone: z.string().exactOptional(),
      tms_user_name: z
        .string()
        .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
        .exactOptional(),
      user_groups: z.array(UserGroupSchema).exactOptional(),
      vendor: z
        .object({
          can_work_manual_files: z.boolean().exactOptional(),
          email_open_rate: z.float32().exactOptional(),
          is_frozen: z.boolean().exactOptional(),
          is_proofreader: z.boolean().exactOptional(),
          language_pairs: z.array(LanguagePairSchema).exactOptional(),
          native_language: z
            .string()
            .meta({ description: 'Native language of user' })
            .exactOptional(),
          pam_tqs: z.float32().exactOptional(),
          paypal_email: z.string().exactOptional(),
          profile_survey: ProfileSurveySchema.meta({
            description: 'Vendor Profile Survey answers',
          }).exactOptional(),
          require_1099: z.boolean().exactOptional(),
          tags: z.array(TagSchema).exactOptional(),
          tms_user_name: z.string().exactOptional(),
          vendor_type: z.string().exactOptional(),
        })
        .exactOptional(),
      zip_code: z
        .string()
        .meta({
          description: '\\@deprecated. use mailing or billing key. new key name is "zip".',
          deprecated: true,
        })
        .exactOptional(),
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
    z.object({
      'with[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('user')),
        )
        .exactOptional(),
      corporateId: z
        .number()
        .meta({ description: 'Corporate account ID to filter for vendor authorization' })
        .exactOptional(),
      manualWorkPermission: z
        .boolean()
        .meta({ description: 'Filter vendors for manual work permission' })
        .exactOptional(),
      sourceLanguage: z.string().meta({ description: 'Source language code' }).exactOptional(),
      targetLanguages: z
        .array(z.string())
        .meta({ description: 'List of target language codes.' })
        .exactOptional(),
      types: z
        .array(z.enum(['translator', 'proofreader', 'both']))
        .meta({ description: 'List of vendor types' })
        .exactOptional(),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
      order: z.string().exactOptional(),
      clients: z.array(z.int()).exactOptional(),
      communication_channel: z.array(z.string()).exactOptional(),
      corporate_ids_for_auth: z.array(z.int()).exactOptional(),
      corporates: z.array(z.int()).exactOptional(),
      country: z.array(z.string()).exactOptional(),
      created_at: z.string().exactOptional(),
      current_services: z.array(z.string()).exactOptional(),
      daily_proofreading_capacity: z.int().exactOptional(),
      daily_translation_capacity: z.int().exactOptional(),
      destination_languages: z.array(z.int()).exactOptional(),
      dtp_software: z.array(z.string()).exactOptional(),
      email_address: z.string().exactOptional(),
      experience: z.array(z.string()).exactOptional(),
      first_name: z.string().exactOptional(),
      id: z.array(z.int()).exactOptional(),
      is_certified_translator: z.boolean().exactOptional(),
      is_sworn_translator: z.boolean().exactOptional(),
      language_pairs: z.array(z.array(z.int())).exactOptional(),
      last_name: z.string().exactOptional(),
      last_online: z.string().exactOptional(),
      last_worked: z.string().exactOptional(),
      memoq: z.int().exactOptional(),
      memsource: z.int().exactOptional(),
      min_tqs: z.number().exactOptional(),
      omegat: z.int().exactOptional(),
      project_count: z.int().exactOptional(),
      proofreader_experience: z.int().exactOptional(),
      provides_creative_writing_service: z.boolean().exactOptional(),
      provides_postedit_service: z.boolean().exactOptional(),
      quote_file_subjects: z.array(z.string()).exactOptional(),
      reference: z.string().exactOptional(),
      sdl_trados: z.int().exactOptional(),
      search: z.string().exactOptional(),
      skype_id: z.string().exactOptional(),
      smartcat: z.int().exactOptional(),
      smartling: z.int().exactOptional(),
      source_languages: z.array(z.int()).exactOptional(),
      specialization: z.array(z.string()).exactOptional(),
      status: z.array(z.string()).exactOptional(),
      subtitle_edit: z.int().exactOptional(),
      subtitle_workshop: z.int().exactOptional(),
      translator_association: z.string().exactOptional(),
      transsuite_2000: z.int().exactOptional(),
      user_working_timezone: z.array(z.string()).exactOptional(),
      vendor_profile_lsp: z.string().exactOptional(),
      vendor_tags: z.array(z.string()).exactOptional(),
      vendor_type: z.array(z.string()).exactOptional(),
      vendor_working_timezone: z.array(z.string()).exactOptional(),
      word_count: z.int().exactOptional(),
      wordbee: z.int().exactOptional(),
      wordfast: z.int().exactOptional(),
      work_type: z.string().exactOptional(),
      work_with: z.string().exactOptional(),
      working_as: z.array(z.string()).exactOptional(),
      xbench: z.int().exactOptional(),
      xtm: z.int().exactOptional(),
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
  .output(z.array(VendorTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
