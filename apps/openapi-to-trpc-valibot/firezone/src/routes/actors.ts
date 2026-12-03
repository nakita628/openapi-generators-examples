import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        actor_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(ExternalIdentityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ActorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActorsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        actor: v.object({
          allow_email_otp_sign_in: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow Email OTP Sign In'),
            v.metadata({ examples: [false] }),
          ),
          email: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Actor Email. Optional for service accounts.'),
              v.metadata({ examples: ['joe.user@example.com'] }),
            ),
          ),
          is_disabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['Joe User'] })),
          ),
          type: v.optional(
            v.pipe(
              v.picklist(['account_user', 'service_account']),
              v.description('Actor Type. Users can only be promoted to admin in the portal.'),
              v.metadata({ examples: ['account_user'] }),
            ),
          ),
        }),
      }),
    )
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActorsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        actor: v.object({
          allow_email_otp_sign_in: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow Email OTP Sign In'),
            v.metadata({ examples: [false] }),
          ),
          email: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Actor Email. Optional for service accounts.'),
              v.metadata({ examples: ['joe.user@example.com'] }),
            ),
          ),
          is_disabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['Joe User'] })),
          ),
          type: v.optional(
            v.pipe(
              v.picklist(['account_user', 'service_account']),
              v.description('Actor Type. Users can only be promoted to admin in the portal.'),
              v.metadata({ examples: ['account_user'] }),
            ),
          ),
        }),
      }),
    )
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokens: t.procedure
    .input(
      v.object({
        actor_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(ClientTokenListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActorsActorIdClientTokens: t.procedure
    .input(v.object({ actor_id: v.string(), client_token: ClientTokenCreateSchema }))
    .output(ClientTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokens: t.procedure
    .input(v.object({ actor_id: v.string() }))
    .output(DeletedClientTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokensId: t.procedure
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(ClientTokenShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokensId: t.procedure
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(DeletedClientTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdExternalIdentitiesId: t.procedure
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(ExternalIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdExternalIdentitiesId: t.procedure
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(ExternalIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActors: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
          email: v.string(),
          type: v.string(),
        }),
      ),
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
