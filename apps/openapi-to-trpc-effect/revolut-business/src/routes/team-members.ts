import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TeamMemberSchema } from '../components'

const t = initTRPC.create()

export const teamMembersRouter = t.router({
  getTeamMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(
            Schema.withDecodingDefault(
              Effect.succeed('the date-time at which the request is made'),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamMemberSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address of the invited member.' }),
          role_id: Schema.String.annotate({
            description:
              'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address of the invited member.' }),
          id: Schema.String.annotate({ description: 'The ID of the invited member.' }),
          role_id: Schema.String.annotate({
            description:
              'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
          }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time when the member was created.' }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time when the member was last updated.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMembersTeamMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdDepartment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
          department_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the department to assign to the team member.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberIdDepartment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdManager: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
          manager_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the manager to assign to the team member.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberIdManager: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
          role_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({
            description:
              'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembersTeamMemberIdSuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembersTeamMemberIdUnsuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
