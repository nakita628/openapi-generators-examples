import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DateTimeSchema,
  ListRotationOverridesResultSchema,
  SsmContactsArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationOverridesRouter = t.router({
  postXAmzTargetSSMContactsListRotationOverrides: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        RotationId: v.intersect([
          SsmContactsArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
            ),
          ),
        ]),
        StartTime: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time for the beginning of a time range for listing overrides.',
            ),
          ),
        ]),
        EndTime: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The date and time for the end of a time range for listing overrides.'),
          ),
        ]),
      }),
    )
    .output(ListRotationOverridesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
