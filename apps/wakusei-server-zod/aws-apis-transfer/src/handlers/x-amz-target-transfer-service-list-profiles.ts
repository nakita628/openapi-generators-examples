import { os } from '@orpc/server'
import * as z from 'zod'
import { ListProfilesResponseSchema, ProfileTypeSchema } from '../components'

export const postXAmzTargetTransferServiceListProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListProfiles',
    description:
      'Returns a list of the profiles for your system. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for <code>NextToken</code>, you can supply that value to continue listing profiles from where you left off.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
