import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DataResidencySchema,
  DateFormatSchema,
  NotifyCCRecipientEventSchema,
  RequiredSignatureTypeSchema,
  TeamCreateRequestSchema,
  TeamGetInfoResponseSchema,
  TeamGetResponseSchema,
  TeamInvitesResponseSchema,
  TeamMembersResponseSchema,
  TeamRemoveMemberRequestSchema,
  TeamSettingLockSchema,
  TeamSettingsResponseSchema,
  TeamSubTeamsResponseSchema,
  TeamUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const teamRouter = t.router({
  putTeamAddMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
            }),
          ),
          email_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals(['Member', 'Developer', 'Team Manager', 'Admin']).annotate({
              description:
                'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TeamCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TeamGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamDestroy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeam: t.procedure.output(Schema.toStandardSchemaV1(TeamGetResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTeam: t.procedure
    .input(Schema.toStandardSchemaV1(TeamUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(TeamGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TeamGetInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_address: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamInvitesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMembersTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamRemoveMember: t.procedure
    .input(Schema.toStandardSchemaV1(TeamRemoveMemberRequestSchema))
    .output(Schema.toStandardSchemaV1(TeamGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TeamSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.optionalKey(Schema.String),
          set: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                company: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Company name associated with this account or team.',
                  }),
                ),
                custom_signing_redirect_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                  }),
                ),
                custom_signing_redirect_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                  }),
                ),
                custom_tagline: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Company tagline shown with the account or team branding.',
                  }),
                ),
                date_format: Schema.optionalKey(
                  DateFormatSchema.annotate({
                    description:
                      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                  }),
                ),
                is_signature_reminders_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                  }),
                ),
                request_email_from: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                  }),
                ),
                request_email_signature: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Text appended to the end of signature request emails.',
                  }),
                ),
                required_signature_types: Schema.optionalKey(
                  Schema.Array(RequiredSignatureTypeSchema)
                    .check(Schema.isUnique())
                    .annotate({
                      description: 'Signature creation methods a signer is allowed to use.',
                    }),
                ),
                should_enable_tamper_proof: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether a tamper-proof seal is applied to sent signature requests.',
                  }),
                ),
                should_include_distinct_pdfs: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                  }),
                ),
                should_offer_signer_access_code: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether senders can require a custom access code before a signer can open a document.',
                  }),
                ),
                should_offer_signer_sms_authentication: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether senders can require a text-message verification code before a signer can open a document.',
                  }),
                ),
                should_remove_document_id: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the document ID is removed from all pages of sent documents.',
                  }),
                ),
                data_residency: Schema.optionalKey(
                  DataResidencySchema.annotate({
                    description: "Region where the team's documents are stored at rest.",
                  }),
                ),
                allow_team_delete_document_for_everyone: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
                  }),
                ),
                allow_team_download_csv: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the sender, in addition to admins, can download document data as a CSV.',
                  }),
                ),
                lock_team_template_creation: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When enabled, only admins can create and edit templates and template links.',
                  }),
                ),
                lock_team_template_gallery: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When enabled, only admins can access and use the template gallery.',
                  }),
                ),
                self_sign_message: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                self_sign_title: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                signature_request_message: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                signature_request_title: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                multifactor_auth_app: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
                  }),
                ),
                multifactor_auth_sms: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
                  }),
                ),
                qualified_esignature_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether qualified electronic signatures are enabled for the team.',
                  }),
                ),
                sms_signature_delivery: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether signature requests can be delivered by SMS.',
                  }),
                ),
                nom151_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether NOM-151 compliance is enabled for the team.',
                  }),
                ),
                should_enable_in_person_signing: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether in-person signing is enabled for the team.',
                  }),
                ),
                everyone_has_signed_email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Email address notified when everyone has signed.',
                  }),
                ),
                timezone: Schema.optionalKey(
                  Schema.String.annotate({ description: "The team's time zone identifier." }),
                ),
                notify_cc_recipients_setting: Schema.optionalKey(
                  Schema.Array(NotifyCCRecipientEventSchema)
                    .check(Schema.isUnique())
                    .annotate({
                      description: 'Events for which CC recipients receive notifications.',
                    }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      [
                        'company',
                        'custom_signing_redirect_enabled',
                        'custom_signing_redirect_url',
                        'custom_tagline',
                        'date_format',
                        'is_signature_reminders_enabled',
                        'request_email_from',
                        'request_email_signature',
                        'required_signature_types',
                        'should_enable_tamper_proof',
                        'should_include_distinct_pdfs',
                        'should_offer_signer_access_code',
                        'should_offer_signer_sms_authentication',
                        'should_remove_document_id',
                        'data_residency',
                        'allow_team_delete_document_for_everyone',
                        'allow_team_download_csv',
                        'lock_team_template_creation',
                        'lock_team_template_gallery',
                        'self_sign_message',
                        'self_sign_title',
                        'signature_request_message',
                        'signature_request_title',
                        'multifactor_auth_app',
                        'multifactor_auth_sms',
                        'qualified_esignature_enabled',
                        'sms_signature_delivery',
                        'nom151_enabled',
                        'should_enable_in_person_signing',
                        'everyone_has_signed_email',
                        'timezone',
                        'notify_cc_recipients_setting',
                      ].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                  ),
                ),
              )
              .annotate({
                description:
                  'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
              }),
          ),
          lock: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                company: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Company name associated with this account or team.',
                  }),
                ),
                custom_signing_redirect_enabled: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                  }),
                ),
                custom_signing_redirect_url: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                  }),
                ),
                custom_tagline: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Company tagline shown with the account or team branding.',
                  }),
                ),
                date_format: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                  }),
                ),
                is_signature_reminders_enabled: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                  }),
                ),
                request_email_from: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                  }),
                ),
                request_email_signature: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Text appended to the end of signature request emails.',
                  }),
                ),
                required_signature_types: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Signature creation methods a signer is allowed to use.',
                  }),
                ),
                should_enable_tamper_proof: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether a tamper-proof seal is applied to sent signature requests.',
                  }),
                ),
                should_include_distinct_pdfs: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                  }),
                ),
                should_offer_signer_access_code: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether senders can require a custom access code before a signer can open a document.',
                  }),
                ),
                should_offer_signer_sms_authentication: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether senders can require a text-message verification code before a signer can open a document.',
                  }),
                ),
                should_remove_document_id: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether the document ID is removed from all pages of sent documents.',
                  }),
                ),
                data_residency: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: "Region where the team's documents are stored at rest.",
                  }),
                ),
                allow_team_delete_document_for_everyone: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
                  }),
                ),
                allow_team_download_csv: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether the sender, in addition to admins, can download document data as a CSV.',
                  }),
                ),
                lock_team_template_creation: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'When enabled, only admins can create and edit templates and template links.',
                  }),
                ),
                lock_team_template_gallery: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'When enabled, only admins can access and use the template gallery.',
                  }),
                ),
                self_sign_message: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                self_sign_title: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                signature_request_message: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                signature_request_title: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  }),
                ),
                multifactor_auth_app: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
                  }),
                ),
                multifactor_auth_sms: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
                  }),
                ),
                qualified_esignature_enabled: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description:
                      'Whether qualified electronic signatures are enabled for the team.',
                  }),
                ),
                sms_signature_delivery: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Whether signature requests can be delivered by SMS.',
                  }),
                ),
                nom151_enabled: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Whether NOM-151 compliance is enabled for the team.',
                  }),
                ),
                should_enable_in_person_signing: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Whether in-person signing is enabled for the team.',
                  }),
                ),
                everyone_has_signed_email: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Email address notified when everyone has signed.',
                  }),
                ),
                timezone: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: "The team's time zone identifier.",
                  }),
                ),
                notify_cc_recipients_setting: Schema.optionalKey(
                  TeamSettingLockSchema.annotate({
                    description: 'Events for which CC recipients receive notifications.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      [
                        'company',
                        'custom_signing_redirect_enabled',
                        'custom_signing_redirect_url',
                        'custom_tagline',
                        'date_format',
                        'is_signature_reminders_enabled',
                        'request_email_from',
                        'request_email_signature',
                        'required_signature_types',
                        'should_enable_tamper_proof',
                        'should_include_distinct_pdfs',
                        'should_offer_signer_access_code',
                        'should_offer_signer_sms_authentication',
                        'should_remove_document_id',
                        'data_residency',
                        'allow_team_delete_document_for_everyone',
                        'allow_team_download_csv',
                        'lock_team_template_creation',
                        'lock_team_template_gallery',
                        'self_sign_message',
                        'self_sign_title',
                        'signature_request_message',
                        'signature_request_title',
                        'multifactor_auth_app',
                        'multifactor_auth_sms',
                        'qualified_esignature_enabled',
                        'sms_signature_delivery',
                        'nom151_enabled',
                        'should_enable_in_person_signing',
                        'everyone_has_signed_email',
                        'timezone',
                        'notify_cc_recipients_setting',
                      ].includes(key) || Schema.is(Schema.toEncoded(TeamSettingLockSchema))(value),
                  ),
                ),
              )
              .annotate({
                description:
                  'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
              }),
          ),
          unset: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'company',
                'custom_signing_redirect_enabled',
                'custom_signing_redirect_url',
                'custom_tagline',
                'date_format',
                'is_signature_reminders_enabled',
                'request_email_from',
                'request_email_signature',
                'required_signature_types',
                'should_enable_tamper_proof',
                'should_include_distinct_pdfs',
                'should_offer_signer_access_code',
                'should_offer_signer_sms_authentication',
                'should_remove_document_id',
                'data_residency',
                'allow_team_delete_document_for_everyone',
                'allow_team_download_csv',
                'lock_team_template_creation',
                'lock_team_template_gallery',
                'self_sign_message',
                'self_sign_title',
                'signature_request_message',
                'signature_request_title',
                'multifactor_auth_app',
                'multifactor_auth_sms',
                'qualified_esignature_enabled',
                'sms_signature_delivery',
                'nom151_enabled',
                'should_enable_in_person_signing',
                'everyone_has_signed_email',
                'timezone',
                'notify_cc_recipients_setting',
              ]),
            ).annotate({
              description:
                'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamSubTeamsTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSubTeamsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
