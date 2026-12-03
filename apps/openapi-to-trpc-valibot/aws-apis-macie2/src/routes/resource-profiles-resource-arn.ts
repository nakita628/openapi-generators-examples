import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetResourceProfileResponseSchema,
  UpdateResourceProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourceProfilesResourceArnRouter = t.router({
  getResourceProfilesResourceArn: t.procedure
    .input(v.object({ resourceArn: v.string() }))
    .output(GetResourceProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProfilesResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.string(),
        sensitivityScoreOverride: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateResourceProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
