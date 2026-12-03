import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OkSchema, TeamUpdatesOfTeamSchema, TeamUpdatesSchema } from '../components'

const t = initTRPC.create()

export const teamRouter = t.router({
  postTeamTeamIdJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdQuit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamUpdatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdatesTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamUpdatesOfTeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdPmAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
