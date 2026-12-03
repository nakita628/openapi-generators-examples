import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.object({
        page: v.optional(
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
          1n,
        ),
        per_page: v.optional(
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
          10n,
        ),
        user_type: v.optional(v.picklist(['vendor', 'all']), 'all'),
        search: v.optional(v.string()),
        email: v.optional(v.string()),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      v.partial(
        v.object({
          notify: v.boolean(),
          billing: BillingAddressSchema,
          birthday: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          can_work_manual_files: v.pipe(
            v.boolean(),
            v.description('\\@deprecated. use `vendor` key'),
            v.metadata({ deprecated: true }),
          ),
          city: v.pipe(
            v.string(),
            v.description('\\@deprecated. use mailing or billing key.'),
            v.metadata({ deprecated: true }),
          ),
          client: v.partial(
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
          corporate_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          country: v.pipe(
            v.string(),
            v.description('\\@deprecated. use mailing or billing key.'),
            v.metadata({ deprecated: true }),
          ),
          created_at: v.pipe(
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
          do_not_contact: v.boolean(),
          email: v.string(),
          first_name: v.string(),
          has_pwd: v.boolean(),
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
          is_client: v.boolean(),
          is_developer: v.boolean(),
          is_proofreader: v.pipe(
            v.boolean(),
            v.description('\\@deprecated. use `vendor` key'),
            v.metadata({ deprecated: true }),
          ),
          is_prospect: v.boolean(),
          is_sales_person: v.boolean(),
          is_vendor: v.boolean(),
          language_pairs: v.pipe(
            v.array(LanguagePairSchema),
            v.description('\\@deprecated. use `vendor` key'),
            v.metadata({ deprecated: true }),
          ),
          last_name: v.string(),
          last_seen_online_at: v.pipe(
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
          links: UserLinksSchema,
          locale: v.pipe(v.string(), v.description('User Locale')),
          mailing: AddressSchema,
          name: v.string(),
          native_language: v.pipe(
            v.string(),
            v.description('\\@deprecated. Native language of user'),
            v.metadata({ deprecated: true }),
          ),
          nps: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('\\@deprecated. use /stats endpoint for the current nps value.'),
            v.metadata({ deprecated: true }),
          ),
          phone_number: v.string(),
          profile_picture_path: v.string(),
          social_media: SocialMediaSchema,
          state: v.pipe(
            v.string(),
            v.description('\\@deprecated. use mailing or billing key.'),
            v.metadata({ deprecated: true }),
          ),
          status: v.string(),
          street: v.pipe(
            v.string(),
            v.description('\\@deprecated. use mailing or billing key.'),
            v.metadata({ deprecated: true }),
          ),
          timezone: v.string(),
          tms_user_name: v.pipe(
            v.string(),
            v.description('\\@deprecated. use `vendor` key'),
            v.metadata({ deprecated: true }),
          ),
          user_groups: v.array(UserGroupSchema),
          vendor: v.partial(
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
          zip_code: v.pipe(
            v.string(),
            v.description('\\@deprecated. use mailing or billing key. new key name is "zip".'),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAvailableVendors: t.procedure
    .input(
      v.partial(
        v.object({
          'with[]': v.array(v.literal('user')),
          corporateId: v.pipe(
            v.number(),
            v.description('Corporate account ID to filter for vendor authorization'),
          ),
          manualWorkPermission: v.pipe(
            v.boolean(),
            v.description('Filter vendors for manual work permission'),
          ),
          sourceLanguage: v.pipe(v.string(), v.description('Source language code')),
          targetLanguages: v.pipe(
            v.array(v.string()),
            v.description('List of target language codes.'),
          ),
          types: v.pipe(
            v.array(v.picklist(['translator', 'proofreader', 'both'])),
            v.description('List of vendor types'),
          ),
        }),
      ),
    )
    .output(UserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersFilter: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          order_by: v.string(),
          order: v.string(),
          clients: v.array(v.pipe(v.number(), v.integer())),
          communication_channel: v.array(v.string()),
          corporate_ids_for_auth: v.array(v.pipe(v.number(), v.integer())),
          corporates: v.array(v.pipe(v.number(), v.integer())),
          country: v.array(v.string()),
          created_at: v.string(),
          current_services: v.array(v.string()),
          daily_proofreading_capacity: v.pipe(v.number(), v.integer()),
          daily_translation_capacity: v.pipe(v.number(), v.integer()),
          destination_languages: v.array(v.pipe(v.number(), v.integer())),
          dtp_software: v.array(v.string()),
          email_address: v.string(),
          experience: v.array(v.string()),
          first_name: v.string(),
          id: v.array(v.pipe(v.number(), v.integer())),
          is_certified_translator: v.boolean(),
          is_sworn_translator: v.boolean(),
          language_pairs: v.array(v.array(v.pipe(v.number(), v.integer()))),
          last_name: v.string(),
          last_online: v.string(),
          last_worked: v.string(),
          memoq: v.pipe(v.number(), v.integer()),
          memsource: v.pipe(v.number(), v.integer()),
          min_tqs: v.number(),
          omegat: v.pipe(v.number(), v.integer()),
          project_count: v.pipe(v.number(), v.integer()),
          proofreader_experience: v.pipe(v.number(), v.integer()),
          provides_creative_writing_service: v.boolean(),
          provides_postedit_service: v.boolean(),
          quote_file_subjects: v.array(v.string()),
          reference: v.string(),
          sdl_trados: v.pipe(v.number(), v.integer()),
          search: v.string(),
          skype_id: v.string(),
          smartcat: v.pipe(v.number(), v.integer()),
          smartling: v.pipe(v.number(), v.integer()),
          source_languages: v.array(v.pipe(v.number(), v.integer())),
          specialization: v.array(v.string()),
          status: v.array(v.string()),
          subtitle_edit: v.pipe(v.number(), v.integer()),
          subtitle_workshop: v.pipe(v.number(), v.integer()),
          translator_association: v.string(),
          transsuite_2000: v.pipe(v.number(), v.integer()),
          user_working_timezone: v.array(v.string()),
          vendor_profile_lsp: v.string(),
          vendor_tags: v.array(v.string()),
          vendor_type: v.array(v.string()),
          vendor_working_timezone: v.array(v.string()),
          word_count: v.pipe(v.number(), v.integer()),
          wordbee: v.pipe(v.number(), v.integer()),
          wordfast: v.pipe(v.number(), v.integer()),
          work_type: v.string(),
          work_with: v.string(),
          working_as: v.array(v.string()),
          xbench: v.pipe(v.number(), v.integer()),
          xtm: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(UserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSendPasswordReminder: t.procedure
    .input(EmailSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTags: t.procedure.output(v.array(VendorTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
