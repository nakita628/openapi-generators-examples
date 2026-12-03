import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      team_id: z.string().exactOptional(),
      account_id: z
        .string()
        .meta({
          description:
            '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
        })
        .exactOptional(),
      email_address: z
        .email()
        .meta({
          description:
            '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
        })
        .exactOptional(),
      role: z
        .enum(['Member', 'Developer', 'Team Manager', 'Admin'])
        .meta({
          description:
            'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
        })
        .exactOptional(),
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
  .input(z.object({ team_id: z.string().exactOptional() }))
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
  .input(z.object({ email_address: z.string().exactOptional() }))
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
    z.object({
      team_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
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
  .input(z.object({ team_id: z.string().exactOptional() }))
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
    z.object({
      team_id: z.string().exactOptional(),
      set: z
        .looseObject({
          company: z
            .string()
            .meta({ description: 'Company name associated with this account or team.' })
            .exactOptional(),
          custom_signing_redirect_enabled: z
            .boolean()
            .meta({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            })
            .exactOptional(),
          custom_signing_redirect_url: z
            .string()
            .meta({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            })
            .exactOptional(),
          custom_tagline: z
            .string()
            .meta({ description: 'Company tagline shown with the account or team branding.' })
            .exactOptional(),
          date_format: DateFormatSchema.meta({
            description:
              'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
          }).exactOptional(),
          is_signature_reminders_enabled: z
            .boolean()
            .meta({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            })
            .exactOptional(),
          request_email_from: z
            .string()
            .meta({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            })
            .exactOptional(),
          request_email_signature: z
            .string()
            .meta({ description: 'Text appended to the end of signature request emails.' })
            .exactOptional(),
          required_signature_types: z
            .array(RequiredSignatureTypeSchema)
            .refine((val) => new Set(val).size === val.length)
            .meta({ description: 'Signature creation methods a signer is allowed to use.' })
            .exactOptional(),
          should_enable_tamper_proof: z
            .boolean()
            .meta({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            })
            .exactOptional(),
          should_include_distinct_pdfs: z
            .boolean()
            .meta({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            })
            .exactOptional(),
          should_offer_signer_access_code: z
            .boolean()
            .meta({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            })
            .exactOptional(),
          should_offer_signer_sms_authentication: z
            .boolean()
            .meta({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            })
            .exactOptional(),
          should_remove_document_id: z
            .boolean()
            .meta({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            })
            .exactOptional(),
          data_residency: DataResidencySchema.meta({
            description: "Region where the team's documents are stored at rest.",
          }).exactOptional(),
          allow_team_delete_document_for_everyone: z
            .boolean()
            .meta({
              description:
                'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
            })
            .exactOptional(),
          allow_team_download_csv: z
            .boolean()
            .meta({
              description:
                'Whether the sender, in addition to admins, can download document data as a CSV.',
            })
            .exactOptional(),
          lock_team_template_creation: z
            .boolean()
            .meta({
              description:
                'When enabled, only admins can create and edit templates and template links.',
            })
            .exactOptional(),
          lock_team_template_gallery: z
            .boolean()
            .meta({
              description: 'When enabled, only admins can access and use the template gallery.',
            })
            .exactOptional(),
          self_sign_message: z
            .string()
            .meta({
              description:
                'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            })
            .exactOptional(),
          self_sign_title: z
            .string()
            .meta({
              description:
                'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            })
            .exactOptional(),
          signature_request_message: z
            .string()
            .meta({
              description:
                'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
            })
            .exactOptional(),
          signature_request_title: z
            .string()
            .meta({
              description:
                'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
            })
            .exactOptional(),
          multifactor_auth_app: z
            .boolean()
            .meta({
              description:
                'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
            })
            .exactOptional(),
          multifactor_auth_sms: z
            .boolean()
            .meta({
              description:
                'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
            })
            .exactOptional(),
          qualified_esignature_enabled: z
            .boolean()
            .meta({
              description: 'Whether qualified electronic signatures are enabled for the team.',
            })
            .exactOptional(),
          sms_signature_delivery: z
            .boolean()
            .meta({ description: 'Whether signature requests can be delivered by SMS.' })
            .exactOptional(),
          nom151_enabled: z
            .boolean()
            .meta({ description: 'Whether NOM-151 compliance is enabled for the team.' })
            .exactOptional(),
          should_enable_in_person_signing: z
            .boolean()
            .meta({ description: 'Whether in-person signing is enabled for the team.' })
            .exactOptional(),
          everyone_has_signed_email: z
            .string()
            .meta({ description: 'Email address notified when everyone has signed.' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: "The team's time zone identifier." })
            .exactOptional(),
          notify_cc_recipients_setting: z
            .array(NotifyCCRecipientEventSchema)
            .refine((val) => new Set(val).size === val.length)
            .meta({ description: 'Events for which CC recipients receive notifications.' })
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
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
              ].includes(key) || z.any().safeParse(value).success,
          ),
        )
        .meta({
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        })
        .exactOptional(),
      lock: z
        .looseObject({
          company: TeamSettingLockSchema.meta({
            description: 'Company name associated with this account or team.',
          }).exactOptional(),
          custom_signing_redirect_enabled: TeamSettingLockSchema.meta({
            description:
              'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
          }).exactOptional(),
          custom_signing_redirect_url: TeamSettingLockSchema.meta({
            description:
              'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
          }).exactOptional(),
          custom_tagline: TeamSettingLockSchema.meta({
            description: 'Company tagline shown with the account or team branding.',
          }).exactOptional(),
          date_format: TeamSettingLockSchema.meta({
            description:
              'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
          }).exactOptional(),
          is_signature_reminders_enabled: TeamSettingLockSchema.meta({
            description:
              'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
          }).exactOptional(),
          request_email_from: TeamSettingLockSchema.meta({
            description:
              "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
          }).exactOptional(),
          request_email_signature: TeamSettingLockSchema.meta({
            description: 'Text appended to the end of signature request emails.',
          }).exactOptional(),
          required_signature_types: TeamSettingLockSchema.meta({
            description: 'Signature creation methods a signer is allowed to use.',
          }).exactOptional(),
          should_enable_tamper_proof: TeamSettingLockSchema.meta({
            description: 'Whether a tamper-proof seal is applied to sent signature requests.',
          }).exactOptional(),
          should_include_distinct_pdfs: TeamSettingLockSchema.meta({
            description:
              'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
          }).exactOptional(),
          should_offer_signer_access_code: TeamSettingLockSchema.meta({
            description:
              'Whether senders can require a custom access code before a signer can open a document.',
          }).exactOptional(),
          should_offer_signer_sms_authentication: TeamSettingLockSchema.meta({
            description:
              'Whether senders can require a text-message verification code before a signer can open a document.',
          }).exactOptional(),
          should_remove_document_id: TeamSettingLockSchema.meta({
            description: 'Whether the document ID is removed from all pages of sent documents.',
          }).exactOptional(),
          data_residency: TeamSettingLockSchema.meta({
            description: "Region where the team's documents are stored at rest.",
          }).exactOptional(),
          allow_team_delete_document_for_everyone: TeamSettingLockSchema.meta({
            description:
              'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
          }).exactOptional(),
          allow_team_download_csv: TeamSettingLockSchema.meta({
            description:
              'Whether the sender, in addition to admins, can download document data as a CSV.',
          }).exactOptional(),
          lock_team_template_creation: TeamSettingLockSchema.meta({
            description:
              'When enabled, only admins can create and edit templates and template links.',
          }).exactOptional(),
          lock_team_template_gallery: TeamSettingLockSchema.meta({
            description: 'When enabled, only admins can access and use the template gallery.',
          }).exactOptional(),
          self_sign_message: TeamSettingLockSchema.meta({
            description:
              'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
          }).exactOptional(),
          self_sign_title: TeamSettingLockSchema.meta({
            description:
              'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
          }).exactOptional(),
          signature_request_message: TeamSettingLockSchema.meta({
            description:
              'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
          }).exactOptional(),
          signature_request_title: TeamSettingLockSchema.meta({
            description:
              'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
          }).exactOptional(),
          multifactor_auth_app: TeamSettingLockSchema.meta({
            description:
              'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
          }).exactOptional(),
          multifactor_auth_sms: TeamSettingLockSchema.meta({
            description:
              'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
          }).exactOptional(),
          qualified_esignature_enabled: TeamSettingLockSchema.meta({
            description: 'Whether qualified electronic signatures are enabled for the team.',
          }).exactOptional(),
          sms_signature_delivery: TeamSettingLockSchema.meta({
            description: 'Whether signature requests can be delivered by SMS.',
          }).exactOptional(),
          nom151_enabled: TeamSettingLockSchema.meta({
            description: 'Whether NOM-151 compliance is enabled for the team.',
          }).exactOptional(),
          should_enable_in_person_signing: TeamSettingLockSchema.meta({
            description: 'Whether in-person signing is enabled for the team.',
          }).exactOptional(),
          everyone_has_signed_email: TeamSettingLockSchema.meta({
            description: 'Email address notified when everyone has signed.',
          }).exactOptional(),
          timezone: TeamSettingLockSchema.meta({
            description: "The team's time zone identifier.",
          }).exactOptional(),
          notify_cc_recipients_setting: TeamSettingLockSchema.meta({
            description: 'Events for which CC recipients receive notifications.',
          }).exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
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
              ].includes(key) || TeamSettingLockSchema.safeParse(value).success,
          ),
        )
        .meta({
          description:
            'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
        })
        .exactOptional(),
      unset: z
        .array(
          z.enum([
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
        )
        .meta({
          description:
            'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
        })
        .exactOptional(),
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
    z.object({
      team_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(TeamSubTeamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
