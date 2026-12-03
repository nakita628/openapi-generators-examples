import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1n))),
          per_page: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10n))),
          user_type: Schema.Literals(['vendor', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          search: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notify: Schema.optionalKey(Schema.Boolean),
          billing: Schema.optionalKey(BillingAddressSchema),
          birthday: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          can_work_manual_files: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '\\@deprecated. use `vendor` key',
              jsonSchemaDeprecated: true,
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: '\\@deprecated. use mailing or billing key.',
              jsonSchemaDeprecated: true,
            }),
          ),
          client: Schema.optionalKey(
            Schema.Struct({
              corporate: Schema.optionalKey(
                Schema.Struct({
                  email: Schema.optionalKey(Schema.String),
                  id: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                  ),
                  logo: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                  phone_number: Schema.optionalKey(Schema.String),
                }),
              ),
              nps: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ),
              subjects: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                ),
              ),
            }),
          ),
          corporate_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: '\\@deprecated. use mailing or billing key.',
              jsonSchemaDeprecated: true,
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unix epoch time' }),
          ),
          do_not_contact: Schema.optionalKey(Schema.Boolean),
          email: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          has_pwd: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          is_client: Schema.optionalKey(Schema.Boolean),
          is_developer: Schema.optionalKey(Schema.Boolean),
          is_proofreader: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '\\@deprecated. use `vendor` key',
              jsonSchemaDeprecated: true,
            }),
          ),
          is_prospect: Schema.optionalKey(Schema.Boolean),
          is_sales_person: Schema.optionalKey(Schema.Boolean),
          is_vendor: Schema.optionalKey(Schema.Boolean),
          language_pairs: Schema.optionalKey(
            Schema.Array(LanguagePairSchema).annotate({
              description: '\\@deprecated. use `vendor` key',
              jsonSchemaDeprecated: true,
            }),
          ),
          last_name: Schema.optionalKey(Schema.String),
          last_seen_online_at: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unix epoch time' }),
          ),
          links: Schema.optionalKey(UserLinksSchema),
          locale: Schema.optionalKey(Schema.String.annotate({ description: 'User Locale' })),
          mailing: Schema.optionalKey(AddressSchema),
          name: Schema.optionalKey(Schema.String),
          native_language: Schema.optionalKey(
            Schema.String.annotate({
              description: '\\@deprecated. Native language of user',
              jsonSchemaDeprecated: true,
            }),
          ),
          nps: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: '\\@deprecated. use /stats endpoint for the current nps value.',
              jsonSchemaDeprecated: true,
            }),
          ),
          phone_number: Schema.optionalKey(Schema.String),
          profile_picture_path: Schema.optionalKey(Schema.String),
          social_media: Schema.optionalKey(SocialMediaSchema),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: '\\@deprecated. use mailing or billing key.',
              jsonSchemaDeprecated: true,
            }),
          ),
          status: Schema.optionalKey(Schema.String),
          street: Schema.optionalKey(
            Schema.String.annotate({
              description: '\\@deprecated. use mailing or billing key.',
              jsonSchemaDeprecated: true,
            }),
          ),
          timezone: Schema.optionalKey(Schema.String),
          tms_user_name: Schema.optionalKey(
            Schema.String.annotate({
              description: '\\@deprecated. use `vendor` key',
              jsonSchemaDeprecated: true,
            }),
          ),
          user_groups: Schema.optionalKey(Schema.Array(UserGroupSchema)),
          vendor: Schema.optionalKey(
            Schema.Struct({
              can_work_manual_files: Schema.optionalKey(Schema.Boolean),
              email_open_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ),
              is_frozen: Schema.optionalKey(Schema.Boolean),
              is_proofreader: Schema.optionalKey(Schema.Boolean),
              language_pairs: Schema.optionalKey(Schema.Array(LanguagePairSchema)),
              native_language: Schema.optionalKey(
                Schema.String.annotate({ description: 'Native language of user' }),
              ),
              pam_tqs: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ),
              paypal_email: Schema.optionalKey(Schema.String),
              profile_survey: Schema.optionalKey(
                ProfileSurveySchema.annotate({ description: 'Vendor Profile Survey answers' }),
              ),
              require_1099: Schema.optionalKey(Schema.Boolean),
              tags: Schema.optionalKey(Schema.Array(TagSchema)),
              tms_user_name: Schema.optionalKey(Schema.String),
              vendor_type: Schema.optionalKey(Schema.String),
            }),
          ),
          zip_code: Schema.optionalKey(
            Schema.String.annotate({
              description: '\\@deprecated. use mailing or billing key. new key name is "zip".',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAvailableVendors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'with[]': Schema.optionalKey(Schema.Array(Schema.Literal('user'))),
          corporateId: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Corporate account ID to filter for vendor authorization',
            }),
          ),
          manualWorkPermission: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Filter vendors for manual work permission' }),
          ),
          sourceLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Source language code' }),
          ),
          targetLanguages: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of target language codes.' }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['translator', 'proofreader', 'both'])).annotate({
              description: 'List of vendor types',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order_by: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          clients: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          communication_channel: Schema.optionalKey(Schema.Array(Schema.String)),
          corporate_ids_for_auth: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          corporates: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          country: Schema.optionalKey(Schema.Array(Schema.String)),
          created_at: Schema.optionalKey(Schema.String),
          current_services: Schema.optionalKey(Schema.Array(Schema.String)),
          daily_proofreading_capacity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          daily_translation_capacity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          destination_languages: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          dtp_software: Schema.optionalKey(Schema.Array(Schema.String)),
          email_address: Schema.optionalKey(Schema.String),
          experience: Schema.optionalKey(Schema.Array(Schema.String)),
          first_name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          is_certified_translator: Schema.optionalKey(Schema.Boolean),
          is_sworn_translator: Schema.optionalKey(Schema.Boolean),
          language_pairs: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
          last_name: Schema.optionalKey(Schema.String),
          last_online: Schema.optionalKey(Schema.String),
          last_worked: Schema.optionalKey(Schema.String),
          memoq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          memsource: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_tqs: Schema.optionalKey(Schema.Number),
          omegat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          proofreader_experience: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provides_creative_writing_service: Schema.optionalKey(Schema.Boolean),
          provides_postedit_service: Schema.optionalKey(Schema.Boolean),
          quote_file_subjects: Schema.optionalKey(Schema.Array(Schema.String)),
          reference: Schema.optionalKey(Schema.String),
          sdl_trados: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          skype_id: Schema.optionalKey(Schema.String),
          smartcat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          smartling: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          source_languages: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          specialization: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(Schema.Array(Schema.String)),
          subtitle_edit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          subtitle_workshop: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          translator_association: Schema.optionalKey(Schema.String),
          transsuite_2000: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          user_working_timezone: Schema.optionalKey(Schema.Array(Schema.String)),
          vendor_profile_lsp: Schema.optionalKey(Schema.String),
          vendor_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          vendor_type: Schema.optionalKey(Schema.Array(Schema.String)),
          vendor_working_timezone: Schema.optionalKey(Schema.Array(Schema.String)),
          word_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wordbee: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wordfast: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          work_type: Schema.optionalKey(Schema.String),
          work_with: Schema.optionalKey(Schema.String),
          working_as: Schema.optionalKey(Schema.Array(Schema.String)),
          xbench: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          xtm: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSendPasswordReminder: t.procedure
    .input(Schema.toStandardSchemaV1(EmailSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(VendorTagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
