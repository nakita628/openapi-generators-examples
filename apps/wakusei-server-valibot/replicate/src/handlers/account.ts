import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    summary: 'Get the authenticated account',
    description:
      'Returns information about the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/account\n```\n\nThe response will be a JSON object describing the account:\n\n```json\n{\n  "type": "organization",\n  "username": "acme",\n  "name": "Acme Corp, Inc.",\n  "github_url": "https://github.com/acme",\n}\n```\n',
    successDescription: 'Success',
  })
  .output(
    v.object({
      avatar_url: v.optional(
        v.pipe(v.pipe(v.string(), v.url()), v.description('The avatar URL for the account.')),
      ),
      github_url: v.optional(
        v.pipe(v.pipe(v.string(), v.url()), v.description('The GitHub URL of the account.')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the account.'))),
      type: v.pipe(
        v.picklist(['organization', 'user']),
        v.description('The account type. Can be a user or an organization.'),
      ),
      username: v.pipe(v.string(), v.description('The username of the account.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
