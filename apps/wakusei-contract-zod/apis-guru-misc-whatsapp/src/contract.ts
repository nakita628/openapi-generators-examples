import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ApplicationSettingsSchema,
  BackupSettingsRequestBodySchema,
  BackupSettingsResponseSchema,
  BusinessProfileSchema,
  CheckContactRequestBodySchema,
  CheckContactResponseSchema,
  CreateGroupRequestBodySchema,
  CreateUserRequestBodySchema,
  DetailedUserResponseSchema,
  EnableTwoStepRequestBodySchema,
  GetBusinessProfileResponseSchema,
  GetMediaProvidersResponseSchema,
  GetProfileAboutResponseSchema,
  GetProfilePhotoResponseSchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
  LoginAdminRequestBodySchema,
  MediaProviderSchema,
  MessageResponseSchema,
  ProfileAboutSchema,
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  ResponseSchema,
  RestoreSettingsRequestBodySchema,
  SendMessageRequestBodySchema,
  SetShardsRequestBodySchema,
  UploadMediaResponseSchema,
  UserLoginResponseSchema,
  UserResponseSchema,
} from './components'

export const contract = {
  postAccount: oc
    .route({
      method: 'POST',
      path: '/account',
      tags: ['Registration'],
      summary: 'Request-Code',
      successStatus: 201,
      successDescription:
        'Created: the account already exists. You are already registered, so you do not need to do anything else.',
    })
    .input(RequestCodeRequestBodySchema),
  postAccountShards: oc
    .route({
      method: 'POST',
      path: '/account/shards',
      tags: ['Application'],
      summary: 'Set-Shards',
    })
    .input(SetShardsRequestBodySchema),
  postAccountVerify: oc
    .route({
      method: 'POST',
      path: '/account/verify',
      tags: ['Registration'],
      summary: 'Register-Account',
    })
    .input(RegisterAccountRequestBodySchema),
  postCertificatesExternal: oc.route({
    method: 'POST',
    path: '/certificates/external',
    tags: ['Certificates'],
    summary: 'Upload-Certificate',
  }),
  getCertificatesExternalCa: oc.route({
    method: 'GET',
    path: '/certificates/external/ca',
    tags: ['Certificates'],
    summary: 'Download-CA-Certificate',
  }),
  getCertificatesWebhooksCa: oc.route({
    method: 'GET',
    path: '/certificates/webhooks/ca',
    tags: ['Certificates'],
    summary: 'Download Webhook CA Certificate',
  }),
  postCertificatesWebhooksCa: oc.route({
    method: 'POST',
    path: '/certificates/webhooks/ca',
    tags: ['Certificates'],
    summary: 'Upload Webhook CA Certificate',
  }),
  deleteCertificatesWebhooksCa: oc.route({
    method: 'DELETE',
    path: '/certificates/webhooks/ca',
    tags: ['Certificates'],
    summary: 'Delete Webhook CA Certificate',
  }),
  postContacts: oc
    .route({ method: 'POST', path: '/contacts', tags: ['Contacts'], summary: 'Check-Contact' })
    .input(CheckContactRequestBodySchema)
    .output(CheckContactResponseSchema),
  getGroups: oc
    .route({ method: 'GET', path: '/groups', tags: ['Groups'], summary: 'Get-All-Groups' })
    .output(GroupsResponseSchema),
  postGroups: oc
    .route({ method: 'POST', path: '/groups', tags: ['Groups'], summary: 'Create-Group' })
    .input(CreateGroupRequestBodySchema)
    .output(GroupsResponseSchema),
  getGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/groups/{GroupId}',
      tags: ['Groups'],
      summary: 'Get-Group-Info',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(GroupResponseSchema),
  putGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/groups/{GroupId}',
      tags: ['Groups'],
      summary: 'Update-Group-Info',
    })
    .input(z.object({ GroupId: z.string(), subject: z.string() })),
  deleteGroupsGroupIdAdmins: oc
    .route({
      method: 'DELETE',
      path: '/groups/{GroupId}/admins',
      tags: ['Groups'],
      summary: 'Demote-Group-Admin',
    })
    .input(
      z.object({
        GroupId: z.string(),
        wa_ids: z
          .array(z.string())
          .meta({
            description: 'The WhatsApp IDs of the people to be added or removed as group admins',
          }),
      }),
    ),
  patchGroupsGroupIdAdmins: oc
    .route({
      method: 'PATCH',
      path: '/groups/{GroupId}/admins',
      tags: ['Groups'],
      summary: 'Promote-To-Group-Admin',
    })
    .input(
      z.object({
        GroupId: z.string(),
        wa_ids: z
          .array(z.string())
          .meta({
            description: 'The WhatsApp IDs of the people to be added or removed as group admins',
          }),
      }),
    ),
  getGroupsGroupIdIcon: oc
    .route({
      method: 'GET',
      path: '/groups/{GroupId}/icon',
      tags: ['Groups'],
      summary: 'Get-Group-Icon-Binary',
    })
    .input(z.object({ GroupId: z.string() })),
  postGroupsGroupIdIcon: oc
    .route({
      method: 'POST',
      path: '/groups/{GroupId}/icon',
      tags: ['Groups'],
      summary: 'Set-Group-Icon',
    })
    .input(z.object({ GroupId: z.string() })),
  deleteGroupsGroupIdIcon: oc
    .route({
      method: 'DELETE',
      path: '/groups/{GroupId}/icon',
      tags: ['Groups'],
      summary: 'Delete-Group-Icon',
    })
    .input(z.object({ GroupId: z.string() })),
  getGroupsGroupIdInvite: oc
    .route({
      method: 'GET',
      path: '/groups/{GroupId}/invite',
      tags: ['Groups'],
      summary: 'Get-Group-Invite',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(GroupInviteResponseSchema),
  deleteGroupsGroupIdInvite: oc
    .route({
      method: 'DELETE',
      path: '/groups/{GroupId}/invite',
      tags: ['Groups'],
      summary: 'Delete-Group-Invite',
    })
    .input(z.object({ GroupId: z.string() })),
  postGroupsGroupIdLeave: oc
    .route({
      method: 'POST',
      path: '/groups/{GroupId}/leave',
      tags: ['Groups'],
      summary: 'Leave-Group',
    })
    .input(z.object({ GroupId: z.string() })),
  deleteGroupsGroupIdParticipants: oc
    .route({
      method: 'DELETE',
      path: '/groups/{GroupId}/participants',
      tags: ['Groups'],
      summary: 'Remove-Group-Participant',
    })
    .input(
      z.object({ GroupId: z.string(), wa_ids: z.array(z.string()).meta({ description: '' }) }),
    ),
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Check-Health',
  }),
  postMedia: oc
    .route({ method: 'POST', path: '/media', tags: ['Media'], summary: 'Upload-Media' })
    .output(UploadMediaResponseSchema),
  getMediaMediaId: oc
    .route({ method: 'GET', path: '/media/{MediaId}', tags: ['Media'], summary: 'Download-Media' })
    .input(z.object({ MediaId: z.string() })),
  deleteMediaMediaId: oc
    .route({ method: 'DELETE', path: '/media/{MediaId}', tags: ['Media'], summary: 'Delete-Media' })
    .input(z.object({ MediaId: z.string() })),
  postMessages: oc
    .route({ method: 'POST', path: '/messages', tags: ['Messages'], summary: 'Send-Message' })
    .input(SendMessageRequestBodySchema)
    .output(MessageResponseSchema),
  putMessagesMessageID: oc
    .route({
      method: 'PUT',
      path: '/messages/{MessageID}',
      tags: ['Messages'],
      summary: 'Mark-Message-As-Read',
    })
    .input(z.object({ MessageID: z.string(), status: z.string().default('read') })),
  getMetrics: oc
    .route({
      method: 'GET',
      path: '/metrics',
      tags: ['Health'],
      summary: 'Get-Metrics (since v2.21.3)',
    })
    .input(z.object({ format: z.string().exactOptional() }))
    .output(z.object({})),
  postSettingsAccountTwoStep: oc
    .route({
      method: 'POST',
      path: '/settings/account/two-step',
      tags: ['Two-Step Verification'],
      summary: 'Enable-Two-Step',
    })
    .input(EnableTwoStepRequestBodySchema),
  deleteSettingsAccountTwoStep: oc.route({
    method: 'DELETE',
    path: '/settings/account/two-step',
    tags: ['Two-Step Verification'],
    summary: 'Disable-Two-Step',
  }),
  getSettingsApplication: oc
    .route({
      method: 'GET',
      path: '/settings/application',
      tags: ['Application'],
      summary: 'Get-Application-Settings',
    })
    .output(ApplicationSettingsSchema),
  deleteSettingsApplication: oc.route({
    method: 'DELETE',
    path: '/settings/application',
    tags: ['Application'],
    summary: 'Reset-Application-Settings',
  }),
  patchSettingsApplication: oc
    .route({
      method: 'PATCH',
      path: '/settings/application',
      tags: ['Application'],
      summary: 'Update-Application-Settings',
      description:
        'If a field is not present in the request, no change is made to that setting. For example, if on_call_pager is not sent with the request, the existing configuration for on_call_pager is unchanged.',
    })
    .input(ApplicationSettingsSchema)
    .output(ResponseSchema),
  getSettingsApplicationMediaProviders: oc
    .route({
      method: 'GET',
      path: '/settings/application/media/providers',
      tags: ['Application'],
      summary: 'Get-Media-Providers',
    })
    .output(GetMediaProvidersResponseSchema),
  postSettingsApplicationMediaProviders: oc
    .route({
      method: 'POST',
      path: '/settings/application/media/providers',
      tags: ['Application'],
      summary: 'Update-Media-Providers',
    })
    .input(z.array(MediaProviderSchema).meta({ description: '' })),
  deleteSettingsApplicationMediaProvidersProviderName: oc
    .route({
      method: 'DELETE',
      path: '/settings/application/media/providers/{ProviderName}',
      tags: ['Application'],
      summary: 'Delete-Media-Providers',
    })
    .input(z.object({ ProviderName: z.string() })),
  postSettingsBackup: oc
    .route({
      method: 'POST',
      path: '/settings/backup',
      tags: ['Backup/Restore'],
      summary: 'Backup-Settings',
    })
    .input(BackupSettingsRequestBodySchema)
    .output(BackupSettingsResponseSchema),
  getSettingsBusinessProfile: oc
    .route({
      method: 'GET',
      path: '/settings/business/profile',
      tags: ['Business Profile'],
      summary: 'Get-Business-Profile',
    })
    .output(GetBusinessProfileResponseSchema),
  postSettingsBusinessProfile: oc
    .route({
      method: 'POST',
      path: '/settings/business/profile',
      tags: ['Business Profile'],
      summary: 'Update-Business-Profile',
    })
    .input(BusinessProfileSchema),
  getSettingsProfileAbout: oc
    .route({
      method: 'GET',
      path: '/settings/profile/about',
      tags: ['Profile'],
      summary: 'Get-Profile-About',
    })
    .output(GetProfileAboutResponseSchema),
  patchSettingsProfileAbout: oc
    .route({
      method: 'PATCH',
      path: '/settings/profile/about',
      tags: ['Profile'],
      summary: 'Update-Profile-About',
    })
    .input(ProfileAboutSchema),
  getSettingsProfilePhoto: oc
    .route({
      method: 'GET',
      path: '/settings/profile/photo',
      tags: ['Profile'],
      summary: 'Get-Profile-Photo',
    })
    .input(z.object({ format: z.string().exactOptional() }))
    .output(GetProfilePhotoResponseSchema),
  postSettingsProfilePhoto: oc.route({
    method: 'POST',
    path: '/settings/profile/photo',
    tags: ['Profile'],
    summary: 'Update-Profile-Photo',
  }),
  deleteSettingsProfilePhoto: oc.route({
    method: 'DELETE',
    path: '/settings/profile/photo',
    summary: 'Delete-Profile-Photo',
  }),
  postSettingsRestore: oc
    .route({
      method: 'POST',
      path: '/settings/restore',
      tags: ['Backup/Restore'],
      summary: 'Restore-Settings',
    })
    .input(RestoreSettingsRequestBodySchema),
  getStatsApp: oc
    .route({ method: 'GET', path: '/stats/app', tags: ['Health'], summary: 'Get-App-Stats' })
    .input(z.object({ format: z.string().exactOptional() }))
    .output(z.object({})),
  getStatsDb: oc
    .route({ method: 'GET', path: '/stats/db', tags: ['Health'], summary: 'Get-DB-Stats' })
    .input(z.object({ format: z.string().exactOptional() }))
    .output(z.object({})),
  getSupport: oc
    .route({ method: 'GET', path: '/support', tags: ['Health'], summary: 'Get-Support-Info' })
    .output(z.object({})),
  postUsers: oc
    .route({ method: 'POST', path: '/users', tags: ['Users'], summary: 'Create-User' })
    .input(CreateUserRequestBodySchema)
    .output(UserResponseSchema),
  postUsersLogin: oc
    .route({ method: 'POST', path: '/users/login', tags: ['Users'], summary: 'Login-User' })
    .input(LoginAdminRequestBodySchema)
    .output(UserLoginResponseSchema),
  postUsersLogout: oc.route({
    method: 'POST',
    path: '/users/logout',
    tags: ['Users'],
    summary: 'Logout-User',
  }),
  getUsersUserUsername: oc
    .route({ method: 'GET', path: '/users/{UserUsername}', tags: ['Users'], summary: 'Get-User' })
    .input(z.object({ UserUsername: z.string() }))
    .output(DetailedUserResponseSchema),
  putUsersUserUsername: oc
    .route({
      method: 'PUT',
      path: '/users/{UserUsername}',
      tags: ['Users'],
      summary: 'Update-User',
    })
    .input(
      z.object({
        UserUsername: z.string(),
        password: z.string().meta({ description: 'password' }),
      }),
    )
    .output(UserResponseSchema),
  deleteUsersUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/users/{UserUsername}',
      tags: ['Users'],
      summary: 'Delete-User',
    })
    .input(z.object({ UserUsername: z.string() }))
    .output(UserResponseSchema),
}
