import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListShareInvitationsOutputSchema, UpdateShareInvitationOutputSchema } from '../components'

const t = initTRPC.create()

export const shareInvitationsRouter = t.router({
  getShareInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadNamePrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'An optional string added to the beginning of each workload name returned in the results.',
            }),
          ),
          LensNamePrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          ShareResourceType: Schema.optionalKey(Schema.Literals(['WORKLOAD', 'LENS'])),
          NextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token to use to retrieve the next set of results.',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListShareInvitationsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShareInvitationsShareInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ShareInvitationId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)),
          ShareInvitationAction: Schema.Literals(['ACCEPT', 'REJECT']).annotate({
            description: 'Share invitation action taken by contributor.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateShareInvitationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
