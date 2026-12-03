import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AuditLogWithCursorSchema,
  OwnerSchema,
  OwnerWithCursorSchema,
  TeamMemberRoleSchema,
  TeamMemberSchema,
  TeamMembersSchema,
} from '../components'

const t = initTRPC.create()

export const ownersRouter = t.router({
  deleteOwnersOwnerIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          userId: Schema.String.check(Schema.isPattern(/^usr-[0-9a-v]{20}$/)).annotate({
            jsonSchemaExamples: ['usr-5k6m7n8p9q0r1s2t3u4v'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnersOwnerIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          userId: Schema.String.check(Schema.isPattern(/^usr-[0-9a-v]{20}$/)).annotate({
            jsonSchemaExamples: ['usr-5k6m7n8p9q0r1s2t3u4v'],
          }),
          role: TeamMemberRoleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          email: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OwnerWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OwnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdAuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T00:00:00Z'] }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-12-31T23:59:59Z'] }),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuditLogWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
