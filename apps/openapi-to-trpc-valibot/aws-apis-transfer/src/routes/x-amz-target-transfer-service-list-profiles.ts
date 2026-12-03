import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListProfilesResponseSchema, ProfileTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListProfilesRouter = t.router({
  postXAmzTargetTransferServiceListProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ProfileType: v.intersect([
            ProfileTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
