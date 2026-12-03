import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteOauthDelegations = os
  .route({
    method: 'DELETE',
    path: '/oauth_delegations',
    tags: ['OAuth Delegations'],
    summary: 'Delete all OAuth delegations',
    description:
      "Delete all OAuth delegations as per provided query parameters.\n\nAn OAuth delegation represents an instance of a user or account's authorization to an app (via OAuth) to access their PagerDuty account.\nCommon apps include the PagerDuty mobile app, Slack, Microsoft Teams, and third-party apps. It also represents a user session in the PagerDuty web app.\n\nDeleting an OAuth delegation will revoke that instance of an app's access to that user or account.\nTo grant access again, reauthorization/reauthentication will be required.\n\nThis endpoint supports deleting mobile app OAuth delegations for a given user, which is equivalent to signing users out of the mobile app. It also supports deleting delegations of type web, which is equivalent to signing users out of the web app.\n\nThis is a synchronous API.\n\nScoped OAuth requires: `oauth_delegations.write`\n",
    successDescription: 'The request to delete delegations has been processed.',
  })
  .input(z.object({ user_id: z.string(), type: z.enum(['mobile', 'web']) }))
  .output(
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthDelegationsRevocationRequestsStatus = os
  .route({
    method: 'GET',
    path: '/oauth_delegations/revocation_requests/status',
    tags: ['OAuth Delegations'],
    summary: 'Get OAuth delegations revocation requests status',
    description:
      '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nGet the status of all OAuth delegations revocation requests for this account, specifically how many requests are still pending. As all requests are now synchronous, no pending requests will be found.\n\nThis endpoint is limited to account owners and admins.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
    deprecated: true,
  })
  .input(z.object({ requested_at_end: z.iso.datetime({ offset: true }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
