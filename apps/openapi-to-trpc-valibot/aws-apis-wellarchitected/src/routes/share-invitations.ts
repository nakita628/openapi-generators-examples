import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListShareInvitationsOutputSchema, UpdateShareInvitationOutputSchema } from '../components'

const t = initTRPC.create()

export const shareInvitationsRouter = t.router({
  getShareInvitations: t.procedure
    .input(
      v.partial(
        v.object({
          WorkloadNamePrefix: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'An optional string added to the beginning of each workload name returned in the results.',
            ),
          ),
          LensNamePrefix: v.pipe(v.string(), v.maxCodePoints(100)),
          ShareResourceType: v.picklist(['WORKLOAD', 'LENS']),
          NextToken: v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        }),
      ),
    )
    .output(ListShareInvitationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShareInvitationsShareInvitationId: t.procedure
    .input(
      v.object({
        ShareInvitationId: v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
        ShareInvitationAction: v.pipe(
          v.picklist(['ACCEPT', 'REJECT']),
          v.description('Share invitation action taken by contributor.'),
        ),
      }),
    )
    .output(UpdateShareInvitationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
