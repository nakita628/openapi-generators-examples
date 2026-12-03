import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const putTeamAddMember = os
  .route({
    method: 'PUT',
    path: '/team/add_member',
    tags: ['Team'],
    summary: 'Add User to Team',
    description:
      'Invites a user (specified using the `email_address` parameter) to your Team. If the user does not currently have a Dropbox Sign Account, a new one will be created for them. If a user is already a part of another Team, a `team_invite_failed` error will be returned.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      team_id: v.optional(v.string()),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
          ),
        ),
      ),
      email_address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
          ),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['Member', 'Developer', 'Team Manager', 'Admin']),
          v.description(
            'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
          ),
        ),
      ),
    }),
  )
  .output(TeamGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamCreate = os
  .route({
    method: 'POST',
    path: '/team/create',
    tags: ['Team'],
    summary: 'Create Team',
    description:
      'Creates a new Team and makes you a member. You must not currently belong to a Team to invoke.',
    successDescription: 'successful operation',
  })
  .input(TeamCreateRequestSchema)
  .output(TeamGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamDestroy = os
  .route({
    method: 'DELETE',
    path: '/team/destroy',
    tags: ['Team'],
    summary: 'Delete Team',
    description:
      'Deletes your Team. Can only be invoked when you have a Team with only one member (yourself).',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeam = os
  .route({
    method: 'GET',
    path: '/team',
    tags: ['Team'],
    summary: 'Get Team',
    description:
      'Returns information about your Team as well as a list of its members. If you do not belong to a Team, a 404 error with an error_name of "not_found" will be returned.',
    successDescription: 'successful operation',
  })
  .output(TeamGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeam = os
  .route({
    method: 'PUT',
    path: '/team',
    tags: ['Team'],
    summary: 'Update Team',
    description: 'Updates the name of your Team.',
    successDescription: 'successful operation',
  })
  .input(TeamUpdateRequestSchema)
  .output(TeamGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamInfo = os
  .route({
    method: 'GET',
    path: '/team/info',
    tags: ['Team'],
    summary: 'Get Team Info',
    description: 'Provides information about a team.',
    successDescription: 'successful operation',
  })
  .input(v.object({ team_id: v.optional(v.string()) }))
  .output(TeamGetInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamInvites = os
  .route({
    method: 'GET',
    path: '/team/invites',
    tags: ['Team'],
    summary: 'List Team Invites',
    description: 'Provides a list of team invites (and their roles).',
    successDescription: 'successful operation',
  })
  .input(v.object({ email_address: v.optional(v.string()) }))
  .output(TeamInvitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamMembersTeamId = os
  .route({
    method: 'GET',
    path: '/team/members/{team_id}',
    tags: ['Team'],
    summary: 'List Team Members',
    description:
      'Provides a paginated list of members (and their roles) that belong to a given team.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      team_id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(TeamMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamRemoveMember = os
  .route({
    method: 'POST',
    path: '/team/remove_member',
    tags: ['Team'],
    summary: 'Remove User from Team',
    description:
      'Removes the provided user Account from your Team. If the Account had an outstanding invitation to your Team, the invitation will be expired. If you choose to transfer documents from the removed Account to an Account provided in the `new_owner_email_address` parameter (available only for Enterprise plans), the response status code will be 201, which indicates that your request has been queued but not fully executed.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(TeamRemoveMemberRequestSchema)
  .output(TeamGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamSettings = os
  .route({
    method: 'GET',
    path: '/team/settings',
    tags: ['Team'],
    summary: 'Get team settings',
    description:
      "team_id is an optional query parameter and defaults to the authenticated account's team. An organization admin can specify a subteam.",
    successDescription: 'successful operation',
  })
  .input(v.object({ team_id: v.optional(v.string()) }))
  .output(TeamSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamSettings = os
  .route({
    method: 'POST',
    path: '/team/settings',
    tags: ['Team'],
    summary: 'Modify team settings',
    description:
      "team_id is an optional query parameter and defaults to the authenticated account's team. An organization admin can specify a subteam.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      team_id: v.optional(v.string()),
      set: v.optional(
        v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                company: v.pipe(
                  v.string(),
                  v.description('Company name associated with this account or team.'),
                ),
                custom_signing_redirect_enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                  ),
                ),
                custom_signing_redirect_url: v.pipe(
                  v.string(),
                  v.description(
                    'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                  ),
                ),
                custom_tagline: v.pipe(
                  v.string(),
                  v.description('Company tagline shown with the account or team branding.'),
                ),
                date_format: v.pipe(
                  DateFormatSchema,
                  v.description(
                    'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                  ),
                ),
                is_signature_reminders_enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                  ),
                ),
                request_email_from: v.pipe(
                  v.string(),
                  v.description(
                    "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                  ),
                ),
                request_email_signature: v.pipe(
                  v.string(),
                  v.description('Text appended to the end of signature request emails.'),
                ),
                required_signature_types: v.pipe(
                  v.pipe(
                    v.array(RequiredSignatureTypeSchema),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description('Signature creation methods a signer is allowed to use.'),
                ),
                should_enable_tamper_proof: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether a tamper-proof seal is applied to sent signature requests.',
                  ),
                ),
                should_include_distinct_pdfs: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                  ),
                ),
                should_offer_signer_access_code: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether senders can require a custom access code before a signer can open a document.',
                  ),
                ),
                should_offer_signer_sms_authentication: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether senders can require a text-message verification code before a signer can open a document.',
                  ),
                ),
                should_remove_document_id: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the document ID is removed from all pages of sent documents.',
                  ),
                ),
                data_residency: v.pipe(
                  DataResidencySchema,
                  v.description("Region where the team's documents are stored at rest."),
                ),
                allow_team_delete_document_for_everyone: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
                  ),
                ),
                allow_team_download_csv: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the sender, in addition to admins, can download document data as a CSV.',
                  ),
                ),
                lock_team_template_creation: v.pipe(
                  v.boolean(),
                  v.description(
                    'When enabled, only admins can create and edit templates and template links.',
                  ),
                ),
                lock_team_template_gallery: v.pipe(
                  v.boolean(),
                  v.description(
                    'When enabled, only admins can access and use the template gallery.',
                  ),
                ),
                self_sign_message: v.pipe(
                  v.string(),
                  v.description(
                    'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                self_sign_title: v.pipe(
                  v.string(),
                  v.description(
                    'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                signature_request_message: v.pipe(
                  v.string(),
                  v.description(
                    'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                signature_request_title: v.pipe(
                  v.string(),
                  v.description(
                    'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                multifactor_auth_app: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
                  ),
                ),
                multifactor_auth_sms: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
                  ),
                ),
                qualified_esignature_enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether qualified electronic signatures are enabled for the team.',
                  ),
                ),
                sms_signature_delivery: v.pipe(
                  v.boolean(),
                  v.description('Whether signature requests can be delivered by SMS.'),
                ),
                nom151_enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether NOM-151 compliance is enabled for the team.'),
                ),
                should_enable_in_person_signing: v.pipe(
                  v.boolean(),
                  v.description('Whether in-person signing is enabled for the team.'),
                ),
                everyone_has_signed_email: v.pipe(
                  v.string(),
                  v.description('Email address notified when everyone has signed.'),
                ),
                timezone: v.pipe(v.string(), v.description("The team's time zone identifier.")),
                notify_cc_recipients_setting: v.pipe(
                  v.pipe(
                    v.array(NotifyCCRecipientEventSchema),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description('Events for which CC recipients receive notifications.'),
                ),
              }),
            ),
            v.check((input) =>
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
                  ].includes(key) || v.safeParse(v.any(), value).success,
              ),
            ),
          ),
          v.description(
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
          ),
        ),
      ),
      lock: v.optional(
        v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                company: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Company name associated with this account or team.'),
                ),
                custom_signing_redirect_enabled: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                  ),
                ),
                custom_signing_redirect_url: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                  ),
                ),
                custom_tagline: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Company tagline shown with the account or team branding.'),
                ),
                date_format: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                  ),
                ),
                is_signature_reminders_enabled: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                  ),
                ),
                request_email_from: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                  ),
                ),
                request_email_signature: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Text appended to the end of signature request emails.'),
                ),
                required_signature_types: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Signature creation methods a signer is allowed to use.'),
                ),
                should_enable_tamper_proof: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether a tamper-proof seal is applied to sent signature requests.',
                  ),
                ),
                should_include_distinct_pdfs: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                  ),
                ),
                should_offer_signer_access_code: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether senders can require a custom access code before a signer can open a document.',
                  ),
                ),
                should_offer_signer_sms_authentication: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether senders can require a text-message verification code before a signer can open a document.',
                  ),
                ),
                should_remove_document_id: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether the document ID is removed from all pages of sent documents.',
                  ),
                ),
                data_residency: v.pipe(
                  TeamSettingLockSchema,
                  v.description("Region where the team's documents are stored at rest."),
                ),
                allow_team_delete_document_for_everyone: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
                  ),
                ),
                allow_team_download_csv: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether the sender, in addition to admins, can download document data as a CSV.',
                  ),
                ),
                lock_team_template_creation: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'When enabled, only admins can create and edit templates and template links.',
                  ),
                ),
                lock_team_template_gallery: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'When enabled, only admins can access and use the template gallery.',
                  ),
                ),
                self_sign_message: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                self_sign_title: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                signature_request_message: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                signature_request_title: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
                  ),
                ),
                multifactor_auth_app: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
                  ),
                ),
                multifactor_auth_sms: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
                  ),
                ),
                qualified_esignature_enabled: v.pipe(
                  TeamSettingLockSchema,
                  v.description(
                    'Whether qualified electronic signatures are enabled for the team.',
                  ),
                ),
                sms_signature_delivery: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Whether signature requests can be delivered by SMS.'),
                ),
                nom151_enabled: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Whether NOM-151 compliance is enabled for the team.'),
                ),
                should_enable_in_person_signing: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Whether in-person signing is enabled for the team.'),
                ),
                everyone_has_signed_email: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Email address notified when everyone has signed.'),
                ),
                timezone: v.pipe(
                  TeamSettingLockSchema,
                  v.description("The team's time zone identifier."),
                ),
                notify_cc_recipients_setting: v.pipe(
                  TeamSettingLockSchema,
                  v.description('Events for which CC recipients receive notifications.'),
                ),
              }),
            ),
            v.check((input) =>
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
                  ].includes(key) || v.safeParse(TeamSettingLockSchema, value).success,
              ),
            ),
          ),
          v.description(
            'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
          ),
        ),
      ),
      unset: v.optional(
        v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
          ),
        ),
      ),
    }),
  )
  .output(TeamSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamSubTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/team/sub_teams/{team_id}',
    tags: ['Team'],
    summary: 'List Sub Teams',
    description: 'Provides a paginated list of sub teams that belong to a given team.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      team_id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(TeamSubTeamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
