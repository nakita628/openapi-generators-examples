import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EndpointGetUsersIDGroupsMessagesSchema,
  EndpointGetUsersIDGroupsSchema,
  EndpointGetUsersIDMetadataCollectionsSchema,
  EndpointGetUsersIDMetadataSchema,
  EndpointGetUsersIDPositionsSchema,
  EndpointGetUsersIDSchema,
  EndpointGetUsersIDSynergiesSchema,
  EndpointGetUsersNearbySchema,
  EndpointGetUsersSchema,
  EndpointPatchUsersIDSynergiesSchema,
  EndpointPatchUsersSchema,
  EndpointPostUsersIDMessagesSchema,
  EndpointPostUsersIDMetadataSchema,
  EndpointPostUsersInvitesSchema,
  EndpointPostUsersMetadataFiltersSchema,
  EndpointPostUsersSearchesSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['connections', 'matches', 'skipped', 'muted']).pipe(
            Schema.withDecodingDefault(Effect.succeed('connections')),
          ),
          order_by: Schema.Literals([
            'id',
            'last_activity',
            'first_name',
            'last_name',
            'industry',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('id'))),
          bubbled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInvites: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointPostUsersInvitesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMetadataFilters: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointPostUsersMetadataFiltersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersNearby: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersNearbySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSearches: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointPostUsersSearchesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Array(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersIDSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersIDGroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDGroupsMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersIDGroupsMessagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIDMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointPostUsersIDMessagesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersIDMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIDMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointPostUsersIDMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDMetadataCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersIDMetadataCollectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          bubbled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersIDPositionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDSynergies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Array(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetUsersIDSynergiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersIDSynergies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointPatchUsersIDSynergiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure.output(Schema.toStandardSchemaV1(EndpointGetUsersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsers: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointPatchUsersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
