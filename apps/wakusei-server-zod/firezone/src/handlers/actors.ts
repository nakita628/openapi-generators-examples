import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActorCreateRequestSchema,
  ActorResponseSchema,
  ActorsResponseSchema,
  ClientTokenCreateResponseSchema,
  ClientTokenCreateSchema,
  ClientTokenListResponseSchema,
  ClientTokenShowResponseSchema,
  DeletedClientTokenResponseSchema,
  DeletedClientTokensResponseSchema,
  ExternalIdentityListResponseSchema,
  ExternalIdentityResponseSchema,
} from '../components'

export const getActorsActorIdExternalIdentities = os
  .route({
    method: 'GET',
    path: '/actors/{actor_id}/external_identities',
    tags: ['External Identities'],
    summary: 'List External Identities for an Actor',
    successDescription: 'ExternalIdentity List Response',
  })
  .input(
    z.object({
      actor_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(ExternalIdentityListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActorsId = os
  .route({
    method: 'GET',
    path: '/actors/{id}',
    tags: ['Actors'],
    summary: 'Show Actor',
    successDescription: 'ActorResponse',
  })
  .input(z.object({ id: z.string() }))
  .output(ActorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putActorsId = os
  .route({
    method: 'PUT',
    path: '/actors/{id}',
    tags: ['Actors'],
    summary: 'Update an Actor',
    description:
      "Updates an Actor.\n\n**Warning: changing an Actor's email signs them out and unlinks their identity providers.**\n\nIf the `email` field is changed to a different address, Firezone will:\n\n- Unlink every identity provider (Google, Okta, Entra, etc.) connected to this Actor.\n- End all active sessions for this Actor, both in the admin portal and on\n  connected Client devices, no matter how the Actor signed in (identity\n  provider, email OTP, or username and password). The user will be signed\n  out immediately.\n\nThe Actor will need to sign in again through their identity provider, which\nre-links it under the new email.\n\nEmail comparison ignores case and surrounding whitespace, so changes like\n`User@Example.com` → `user@example.com` are not treated as a real change\nand will not unlink identities.\n\n**Setting `is_disabled` to `true` immediately revokes all of the Actor's\nauthorizations, disconnects its Clients, and prevents it from\nauthenticating.** An Actor cannot disable itself.\n\nAdmins and API clients can only be changed in the portal, and users can only\nbe promoted to admin there.\n",
    successDescription: 'ActorResponse',
  })
  .input(
    z.object({
      id: z.string(),
      actor: z.object({
        allow_email_otp_sign_in: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow Email OTP Sign In', examples: [false] })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .meta({
            description: 'Actor Email. Optional for service accounts.',
            examples: ['joe.user@example.com'],
          })
          .exactOptional(),
        is_disabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Actor Name', examples: ['Joe User'] })
          .exactOptional(),
        type: z
          .enum(['account_user', 'service_account'])
          .meta({
            description: 'Actor Type. Users can only be promoted to admin in the portal.',
            examples: ['account_user'],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(ActorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActorsId = os
  .route({
    method: 'DELETE',
    path: '/actors/{id}',
    tags: ['Actors'],
    summary: 'Delete an Actor',
    description: 'Deletes an Actor. Admins and API clients can only be deleted in the portal.',
    successDescription: 'ActorResponse',
  })
  .input(z.object({ id: z.string() }))
  .output(ActorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchActorsId = os
  .route({
    method: 'PATCH',
    path: '/actors/{id}',
    tags: ['Actors'],
    summary: 'Update an Actor',
    description:
      "Updates an Actor.\n\n**Warning: changing an Actor's email signs them out and unlinks their identity providers.**\n\nIf the `email` field is changed to a different address, Firezone will:\n\n- Unlink every identity provider (Google, Okta, Entra, etc.) connected to this Actor.\n- End all active sessions for this Actor, both in the admin portal and on\n  connected Client devices, no matter how the Actor signed in (identity\n  provider, email OTP, or username and password). The user will be signed\n  out immediately.\n\nThe Actor will need to sign in again through their identity provider, which\nre-links it under the new email.\n\nEmail comparison ignores case and surrounding whitespace, so changes like\n`User@Example.com` → `user@example.com` are not treated as a real change\nand will not unlink identities.\n\n**Setting `is_disabled` to `true` immediately revokes all of the Actor's\nauthorizations, disconnects its Clients, and prevents it from\nauthenticating.** An Actor cannot disable itself.\n\nAdmins and API clients can only be changed in the portal, and users can only\nbe promoted to admin there.\n",
    successDescription: 'ActorResponse',
  })
  .input(
    z.object({
      id: z.string(),
      actor: z.object({
        allow_email_otp_sign_in: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow Email OTP Sign In', examples: [false] })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .meta({
            description: 'Actor Email. Optional for service accounts.',
            examples: ['joe.user@example.com'],
          })
          .exactOptional(),
        is_disabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Actor Name', examples: ['Joe User'] })
          .exactOptional(),
        type: z
          .enum(['account_user', 'service_account'])
          .meta({
            description: 'Actor Type. Users can only be promoted to admin in the portal.',
            examples: ['account_user'],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(ActorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActorsActorIdClientTokens = os
  .route({
    method: 'GET',
    path: '/actors/{actor_id}/client_tokens',
    tags: ['Client Tokens'],
    summary: 'List Client Tokens for service_account, account_user, or account_admin_user actors',
    successDescription: 'Client Token List Response',
  })
  .input(
    z.object({
      actor_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(ClientTokenListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActorsActorIdClientTokens = os
  .route({
    method: 'POST',
    path: '/actors/{actor_id}/client_tokens',
    tags: ['Client Tokens'],
    summary: 'Create a Client Token for a Service Account',
    successStatus: 201,
    successDescription: 'Client Token Response',
  })
  .input(z.object({ actor_id: z.string(), client_token: ClientTokenCreateSchema }))
  .output(ClientTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActorsActorIdClientTokens = os
  .route({
    method: 'DELETE',
    path: '/actors/{actor_id}/client_tokens',
    tags: ['Client Tokens'],
    summary:
      'Delete all Client Tokens for service_account, account_user, or account_admin_user actors',
    successDescription: 'Deleted Client Tokens Response',
  })
  .input(z.object({ actor_id: z.string() }))
  .output(DeletedClientTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActorsActorIdClientTokensId = os
  .route({
    method: 'GET',
    path: '/actors/{actor_id}/client_tokens/{id}',
    tags: ['Client Tokens'],
    summary: 'Show a Client Token for service_account, account_user, or account_admin_user actors',
    successDescription: 'Client Token Response',
  })
  .input(z.object({ actor_id: z.string(), id: z.string() }))
  .output(ClientTokenShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActorsActorIdClientTokensId = os
  .route({
    method: 'DELETE',
    path: '/actors/{actor_id}/client_tokens/{id}',
    tags: ['Client Tokens'],
    summary: 'Delete a Client Token',
    successDescription: 'Deleted Client Token Response',
  })
  .input(z.object({ actor_id: z.string(), id: z.string() }))
  .output(DeletedClientTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActorsActorIdExternalIdentitiesId = os
  .route({
    method: 'GET',
    path: '/actors/{actor_id}/external_identities/{id}',
    tags: ['External Identities'],
    summary: 'Show External Identity',
    successDescription: 'ExternalIdentity Response',
  })
  .input(z.object({ actor_id: z.string(), id: z.string() }))
  .output(ExternalIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActorsActorIdExternalIdentitiesId = os
  .route({
    method: 'DELETE',
    path: '/actors/{actor_id}/external_identities/{id}',
    tags: ['External Identities'],
    summary: 'Delete an External Identity',
    description:
      'Deletes an External Identity. Identities of admins can only be deleted in the portal.',
    successDescription: 'ExternalIdentity Response',
  })
  .input(z.object({ actor_id: z.string(), id: z.string() }))
  .output(ExternalIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActors = os
  .route({
    method: 'GET',
    path: '/actors',
    tags: ['Actors'],
    summary: 'List Actors',
    successDescription: 'ActorsResponse',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      email: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(ActorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActors = os
  .route({
    method: 'POST',
    path: '/actors',
    tags: ['Actors'],
    summary: 'Create an Actor',
    description: 'Creates an Actor. Admins can only be created in the portal.',
    successStatus: 201,
    successDescription: 'ActorResponse',
  })
  .input(ActorCreateRequestSchema)
  .output(ActorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
