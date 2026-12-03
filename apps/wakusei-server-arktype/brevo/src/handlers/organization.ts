import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'startDate?': type('string'),
      'endDate?': type('string'),
      'email?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'logs?': type(
        type({
          action: type('string').describe('Type of activity in the account.'),
          date: type('string').describe('Time of the activity.'),
          user_agent: type('string').describe(
            'Browser details of the user who performed the activity.',
          ),
          user_email: type('string').describe(
            'Email address of the user who performed activity in the\naccount.',
          ),
          user_ip: type('string').describe(
            'IP address of the user who performed activity in the\naccount.',
          ),
        }),
      )
        .array()
        .describe('Get user activity logs'),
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
    type({
      'users?': type(
        type({
          email: type('string').describe('Email address of the user.'),
          feature_access: type({
            'conversations?': type('string').describe('Conversations features accessiblity.'),
            'crm?': type('string').describe('CRM features accessiblity.'),
            'marketing?': type('string').describe('Marketing features accessiblity.'),
          }).describe('Feature accessiblity given to the user.'),
          is_owner: type('string').describe(
            'Flag for indicating is user owner of the organization.',
          ),
          status: type('string').describe('Status of the invited user.'),
        }),
      )
        .array()
        .describe('Get invited users list'),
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
  .input(type({ email: type('string') }))
  .output(
    type({
      'credit_notes?': type('string[]').describe('Credit note'),
      status: type('string').describe('Status of the API operation.'),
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
    type({
      'invoice_id?': type('string').describe('Invoice id'),
      status: type('string').describe('Status of the API operation.'),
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
  .input(type({ action: type("'resend' | 'cancel'"), email: type('string') }))
  .output(
    type({
      'credit_notes?': type('string[]').describe('Credit note'),
      status: type('string').describe('Status of the API operation.'),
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
    type({
      'credit_notes?': type('string[]').describe('Credit note'),
      'invoice_id?': type('string').describe('Invoice id'),
      status: type('string').describe('Status of the API operation.'),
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
  .input(type({ email: type('string') }))
  .output(
    type({
      email: type('string').describe('Email address of the user.'),
      privileges: type(type({ feature: 'string', permissions: 'string[]' }))
        .array()
        .describe('Granular feature permissions given to the user.'),
      status: type('string').describe('Status of the invited user.'),
    }).describe('Check user permission'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
