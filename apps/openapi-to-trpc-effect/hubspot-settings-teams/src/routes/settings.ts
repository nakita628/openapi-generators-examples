import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BatchResponseTeamMemberResponseSchema,
  CollectionResponseTeamMemberResponseForwardPagingSchema,
  CollectionResponseTeamResponseForwardPagingSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamMemberResponseSchema,
  TeamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsTeams202609: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseTeamResponseForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609: t.procedure
    .input(Schema.toStandardSchemaV1(TeamCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TeamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsTeams202609TeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          name: Schema.Struct({}).annotate({
            description: 'An object representing the new name for the team.',
            jsonSchemaExamples: [null],
          }),
          parentTeamId: Schema.Struct({}).annotate({
            description:
              'An object representing the ID of the parent team to which this team will be associated.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseTeamMemberResponseForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          type: Schema.Literals(['DEFAULT', 'EXTRA']).annotate({
            description:
              "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
            jsonSchemaExamples: [null],
          }),
          userId: Schema.String.annotate({
            description:
              'The unique identifier for the user being assigned to the team. It is a string.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembersBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(TeamMemberAssignmentSchema).annotate({
            description:
              "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseTeamMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          type: Schema.Literals(['DEFAULT', 'EXTRA'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('DEFAULT')))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
