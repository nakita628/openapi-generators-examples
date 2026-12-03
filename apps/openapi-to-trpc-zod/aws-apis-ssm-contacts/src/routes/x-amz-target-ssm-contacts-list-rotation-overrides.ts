import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateTimeSchema,
  ListRotationOverridesResultSchema,
  SsmContactsArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationOverridesRouter = t.router({
  postXAmzTargetSSMContactsListRotationOverrides: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RotationId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
            }),
        ),
        StartTime: z.intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description:
                'The date and time for the beginning of a time range for listing overrides.',
            }),
        ),
        EndTime: z.intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description: 'The date and time for the end of a time range for listing overrides.',
            }),
        ),
      }),
    )
    .output(ListRotationOverridesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
