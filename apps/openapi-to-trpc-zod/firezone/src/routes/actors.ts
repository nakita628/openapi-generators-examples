import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const actorsRouter = t.router({
  getActorsActorIdExternalIdentities: t.procedure
    .input(
      z.object({
        actor_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(ExternalIdentityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ActorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActorsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActorsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokens: t.procedure
    .input(
      z.object({
        actor_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(ClientTokenListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActorsActorIdClientTokens: t.procedure
    .input(z.object({ actor_id: z.string(), client_token: ClientTokenCreateSchema }))
    .output(ClientTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokens: t.procedure
    .input(z.object({ actor_id: z.string() }))
    .output(DeletedClientTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokensId: t.procedure
    .input(z.object({ actor_id: z.string(), id: z.string() }))
    .output(ClientTokenShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokensId: t.procedure
    .input(z.object({ actor_id: z.string(), id: z.string() }))
    .output(DeletedClientTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdExternalIdentitiesId: t.procedure
    .input(z.object({ actor_id: z.string(), id: z.string() }))
    .output(ExternalIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdExternalIdentitiesId: t.procedure
    .input(z.object({ actor_id: z.string(), id: z.string() }))
    .output(ExternalIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActors: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(ActorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActors: t.procedure
    .input(ActorCreateRequestSchema)
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
