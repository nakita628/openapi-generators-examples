import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actor_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalIdentityListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          actor: Schema.Struct({
            allow_email_otp_sign_in: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({ description: 'Allow Email OTP Sign In', jsonSchemaExamples: [false] }),
            email: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Actor Email. Optional for service accounts.',
                jsonSchemaExamples: ['joe.user@example.com'],
              }),
            ),
            is_disabled: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
              jsonSchemaExamples: [false],
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Actor Name',
                jsonSchemaExamples: ['Joe User'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['account_user', 'service_account']).annotate({
                description: 'Actor Type. Users can only be promoted to admin in the portal.',
                jsonSchemaExamples: ['account_user'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          actor: Schema.Struct({
            allow_email_otp_sign_in: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({ description: 'Allow Email OTP Sign In', jsonSchemaExamples: [false] }),
            email: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Actor Email. Optional for service accounts.',
                jsonSchemaExamples: ['joe.user@example.com'],
              }),
            ),
            is_disabled: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
              jsonSchemaExamples: [false],
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Actor Name',
                jsonSchemaExamples: ['Joe User'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['account_user', 'service_account']).annotate({
                description: 'Actor Type. Users can only be promoted to admin in the portal.',
                jsonSchemaExamples: ['account_user'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actor_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientTokenListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActorsActorIdClientTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ actor_id: Schema.String, client_token: ClientTokenCreateSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedClientTokensResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientTokenShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedClientTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdExternalIdentitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExternalIdentityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdExternalIdentitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExternalIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActors: t.procedure
    .input(Schema.toStandardSchemaV1(ActorCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ActorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
