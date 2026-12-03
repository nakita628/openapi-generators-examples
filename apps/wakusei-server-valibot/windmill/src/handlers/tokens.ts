import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ScopeDomainSchema,
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
} from '../components'

export const getTokensListScopes = os
  .route({
    method: 'GET',
    path: '/tokens/list/scopes',
    tags: ['token'],
    summary: 'list of available scopes',
    successDescription: 'list of available scopes',
  })
  .output(v.array(ScopeDomainSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensIntrospect = os
  .route({
    method: 'GET',
    path: '/tokens/introspect',
    tags: ['token'],
    summary: 'describe the token presenting the request',
    description:
      'Reports what the bearer credential of this request is: its row (label, expiry, bound\nworkspace, scopes, carried admin rights), the identity it acts as in `workspace`, and\nwhether the route layer would admit it on `method` `path`. Only the presented token is\never described. Every token may call it, whatever its scopes.\n',
    successDescription: 'what the token is and may do',
  })
  .input(
    v.object({
      workspace: v.optional(v.string()),
      path: v.optional(v.string()),
      method: v.optional(v.string()),
    }),
  )
  .output(TokenIntrospectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokensAdminReliance = os
  .route({
    method: 'POST',
    path: '/tokens/admin_reliance',
    tags: ['token'],
    summary: "what a token would lose without its owner's workspace admin rights",
    description:
      "For each workspace the caller administers among `workspace_ids` (every one when\nomitted), what a token with these scopes reaches only through the caller's admin\nrole: folders they are not a member of, other users' items not shared with them,\nresources the runnables the scopes name reference, and admin-only\nactions the scopes allow. Workspaces with nothing to report are left out. Refused to\na credential that is scoped or withholds admin rights.\n",
    successDescription: 'what each workspace would lose',
  })
  .input(
    v.partial(
      v.object({
        workspace_ids: v.array(v.string()),
        scopes: v.array(v.string()),
        read_only: v.boolean(),
      }),
    ),
  )
  .output(v.array(TokenAdminRelianceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
