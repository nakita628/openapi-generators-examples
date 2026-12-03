import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListResourcesInProtectionGroupResponseSchema,
  ProtectionGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListResourcesInProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616ListResourcesInProtectionGroup: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ProtectionGroupId: v.intersect([
          ProtectionGroupIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
            ),
          ),
        ]),
      }),
    )
    .output(ListResourcesInProtectionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
