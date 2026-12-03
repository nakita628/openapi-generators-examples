import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMemberships: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerTeamMembershipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(TeammembershipsTeamMembershipCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerTeamMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembershipsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          Role: Schema.Literals([1, 2]).annotate({
            description:
              'Role for the user inside the team (1 for leader and 2 for regular member)',
            jsonSchemaExamples: [1],
          }),
          TeamID: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Team identifier',
            jsonSchemaExamples: [1],
          }),
          UserID: Schema.Number.check(Schema.isInt()).annotate({
            description: 'User identifier',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerTeamMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembershipsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
