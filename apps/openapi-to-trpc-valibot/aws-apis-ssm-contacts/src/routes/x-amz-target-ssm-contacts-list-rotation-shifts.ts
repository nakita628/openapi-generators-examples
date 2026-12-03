import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DateTimeSchema, ListRotationShiftsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationShiftsRouter = t.router({
  postXAmzTargetSSMContactsListRotationShifts: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        RotationId: v.intersect([
          SsmContactsArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
            ),
          ),
        ]),
        StartTime: v.optional(
          v.intersect([
            DateTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The date and time for the beginning of the time range to list shifts for.',
              ),
            ),
          ]),
        ),
        EndTime: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The date and time for the end of the time range to list shifts for.'),
          ),
        ]),
      }),
    )
    .output(ListRotationShiftsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
