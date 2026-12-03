import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponseTeamResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609: t.procedure
    .input(TeamCreateRequestSchema)
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamId: t.procedure
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(TeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamId: t.procedure
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsTeams202609TeamId: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        name: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the new name for the team.'),
          v.metadata({ examples: [null] }),
        ),
        parentTeamId: v.pipe(
          v.partial(v.object({})),
          v.description(
            'An object representing the ID of the parent team to which this team will be associated.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseTeamMemberResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        type: v.pipe(
          v.picklist(['DEFAULT', 'EXTRA']),
          v.description(
            "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the user being assigned to the team. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(TeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembersBatch: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(TeamMemberAssignmentSchema),
          v.description(
            "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseTeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamIdMembersUserId: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        type: v.pipe(
          v.optional(v.picklist(['DEFAULT', 'EXTRA']), 'DEFAULT'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
