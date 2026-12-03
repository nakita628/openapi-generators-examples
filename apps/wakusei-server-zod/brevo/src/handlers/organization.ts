import { os } from '@orpc/server'
import * as z from 'zod'
import { InviteuserSchema } from '../components'

export const getOrganizationActivities = os
  .route({
    method: 'GET',
    path: '/organization/activities',
    tags: ['Account', 'Master account'],
    summary: 'Get user activity logs',
    description:
      'Retrieves user activity logs from your organization for security monitoring and audit compliance.\n\nUse this to:\n- Monitor user login activities and access patterns\n- Track account modifications and configuration changes\n- Generate security audit reports and compliance documentation\n- Investigate suspicious activities and unauthorized access\n- Monitor team member actions and account usage\n\nKey information returned:\n- Complete user activity details and timestamps\n- User identification (email, IP address, browser)\n- Action types and activity descriptions\n- Security-relevant events and access logs\n- Historical activity data for audit trails\n\nNote: Requires Enterprise plan for access to organization activity logs.',
    successDescription: 'list of user activity logs',
  })
  .input(
    z.object({
      startDate: z.string().exactOptional(),
      endDate: z.string().exactOptional(),
      email: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({
      logs: z
        .array(
          z.object({
            action: z
              .string()
              .meta({
                description: 'Type of activity in the account.',
                examples: ['login-success'],
              }),
            date: z
              .string()
              .meta({ description: 'Time of the activity.', examples: ['2023-03-27T16:30:00Z'] }),
            user_agent: z
              .string()
              .meta({
                description: 'Browser details of the user who performed the activity.',
                examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
              }),
            user_email: z
              .string()
              .meta({
                description: 'Email address of the user who performed activity in the\naccount.',
                examples: ['test@mycompany.com'],
              }),
            user_ip: z
              .string()
              .meta({
                description: 'IP address of the user who performed activity in the\naccount.',
                examples: ['192.158.1.38'],
              }),
          }),
        )
        .meta({ description: 'Get user activity logs' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationInvitedUsers = os
  .route({
    method: 'GET',
    path: '/organization/invited/users',
    tags: ['User'],
    summary: 'Get the list of all your users',
    description:
      'Retrieves the list of all users associated with your organization, including both active and pending invited users. Each user entry includes their email address, owner status, current invitation status, and feature access levels for marketing, CRM, and conversations.',
    successDescription: 'list of all your users',
  })
  .output(
    z.object({
      users: z
        .array(
          z.object({
            email: z
              .string()
              .meta({
                description: 'Email address of the user.',
                examples: ['pendingInvitedUser@company.com'],
              }),
            feature_access: z
              .object({
                conversations: z
                  .string()
                  .meta({ description: 'Conversations features accessiblity.', examples: ['none'] })
                  .exactOptional(),
                crm: z
                  .string()
                  .meta({ description: 'CRM features accessiblity.', examples: ['full'] })
                  .exactOptional(),
                marketing: z
                  .string()
                  .meta({ description: 'Marketing features accessiblity.', examples: ['custom'] })
                  .exactOptional(),
              })
              .meta({ description: 'Feature accessiblity given to the user.' }),
            is_owner: z
              .string()
              .meta({
                description: 'Flag for indicating is user owner of the organization.',
                examples: [true],
              }),
            status: z
              .string()
              .meta({ description: 'Status of the invited user.', examples: ['active'] }),
          }),
        )
        .meta({ description: 'Get invited users list' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationUserInvitationRevokeEmail = os
  .route({
    method: 'PUT',
    path: '/organization/user/invitation/revoke/{email}',
    tags: ['User'],
    summary: 'Revoke user permission',
    description:
      "Revokes all permissions for an invited user in the organization, effectively removing their access to the platform. If the user''s plan change generated credit notes, they are returned in the response for billing reconciliation.",
    successDescription: 'Credit note exists',
  })
  .input(z.object({ email: z.string() }))
  .output(
    z.object({
      credit_notes: z
        .array(z.string().meta({ examples: ['TEST-123'] }))
        .meta({ description: 'Credit note' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationUserInvitationSend = os
  .route({
    method: 'POST',
    path: '/organization/user/invitation/send',
    tags: ['User'],
    summary: 'Send invitation to user',
    description:
      '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - If `all_features_access: false` then only privileges are\nrequired otherwise if `true` then it\'s assumed that all permissions will be\nthere for the invited user. - The availability of feature and its permission\ndepends on your current plan. Please select the features and permissions\naccordingly.',
    successDescription: 'Success',
  })
  .input(InviteuserSchema)
  .output(
    z.object({
      invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
      status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationUserInvitationActionEmail = os
  .route({
    method: 'PUT',
    path: '/organization/user/invitation/{action}/{email}',
    tags: ['User'],
    summary: 'Resend / Cancel invitation',
    description:
      "Resends or cancels a pending invitation for a user in the organization, depending on the action path parameter. Use `resend` to send a new invitation email to the user, or `cancel` to revoke the pending invitation entirely and remove the user''s pending access.",
    successDescription: 'Success',
  })
  .input(z.object({ action: z.enum(['resend', 'cancel']), email: z.string() }))
  .output(
    z.object({
      credit_notes: z
        .array(z.string().meta({ examples: ['TEST-123'] }))
        .meta({ description: 'Credit note' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationUserUpdatePermissions = os
  .route({
    method: 'POST',
    path: '/organization/user/update/permissions',
    tags: ['User'],
    summary: 'Update permission for a user',
    description:
      '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - The privileges array remains the same as in the send invitation;\nthe user simply needs to provide the permissions that need to be updated. -\nThe availability of feature and its permission depends on your current plan.\nPlease select the features and permissions accordingly.',
    successDescription: 'Success',
  })
  .input(InviteuserSchema)
  .output(
    z.object({
      credit_notes: z
        .array(z.string().meta({ examples: ['TEST-123'] }))
        .meta({ description: 'Credit note' })
        .exactOptional(),
      invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
      status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationUserEmailPermissions = os
  .route({
    method: 'GET',
    path: '/organization/user/{email}/permissions',
    tags: ['User'],
    summary: 'Check user permission',
    description:
      "Retrieves the granular feature-level permissions assigned to a specific user in the organization, identified by their email address. The response includes the user''s current status (active or pending) and a detailed list of privileges specifying which features and permission levels are granted.",
    successDescription: "list of all the user's permissions",
  })
  .input(z.object({ email: z.string() }))
  .output(
    z
      .object({
        email: z
          .string()
          .meta({
            description: 'Email address of the user.',
            examples: ['invitedUser@company.com'],
          }),
        privileges: z
          .array(
            z.object({
              feature: z.string().meta({ examples: ['Email campaign'] }),
              permissions: z.array(z.string().meta({ examples: ['Create / edit / delete'] })),
            }),
          )
          .meta({ description: 'Granular feature permissions given to the user.' }),
        status: z
          .string()
          .meta({ description: 'Status of the invited user.', examples: ['active'] }),
      })
      .meta({ description: 'Check user permission' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
