import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListProfilesResponseSchema, ProfileTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListProfilesRouter = t.router({
  postXAmzTargetTransferServiceListProfiles: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProfileType: z
          .intersection(
            ProfileTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
