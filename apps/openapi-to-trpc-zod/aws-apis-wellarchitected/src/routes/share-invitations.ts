import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListShareInvitationsOutputSchema, UpdateShareInvitationOutputSchema } from '../components'

const t = initTRPC.create()

export const shareInvitationsRouter = t.router({
  getShareInvitations: t.procedure
    .input(
      z.object({
        WorkloadNamePrefix: z
          .string()
          .max(100)
          .meta({
            description:
              'An optional string added to the beginning of each workload name returned in the results.',
          })
          .exactOptional(),
        LensNamePrefix: z.string().max(100).exactOptional(),
        ShareResourceType: z.enum(['WORKLOAD', 'LENS']).exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(ListShareInvitationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShareInvitationsShareInvitationId: t.procedure
    .input(
      z.object({
        ShareInvitationId: z.string().regex(/[0-9a-f]{32}/),
        ShareInvitationAction: z
          .enum(['ACCEPT', 'REJECT'])
          .meta({ description: 'Share invitation action taken by contributor.' }),
      }),
    )
    .output(UpdateShareInvitationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
