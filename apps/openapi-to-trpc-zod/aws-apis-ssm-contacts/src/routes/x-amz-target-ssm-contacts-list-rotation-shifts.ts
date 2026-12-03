import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DateTimeSchema, ListRotationShiftsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationShiftsRouter = t.router({
  postXAmzTargetSSMContactsListRotationShifts: t.procedure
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
                'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
            }),
        ),
        StartTime: z
          .intersection(
            DateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The date and time for the beginning of the time range to list shifts for.',
              }),
          )
          .exactOptional(),
        EndTime: z.intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description: 'The date and time for the end of the time range to list shifts for.',
            }),
        ),
      }),
    )
    .output(ListRotationShiftsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
