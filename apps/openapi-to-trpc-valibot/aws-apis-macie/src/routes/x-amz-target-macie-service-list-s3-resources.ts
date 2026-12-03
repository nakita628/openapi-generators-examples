import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AWSAccountIdSchema, ListS3ResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceListS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceListS3Resources: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          memberAccountId: v.intersect([
            AWSAccountIdSchema,
            v.pipe(
              v.any(),
              v.description(
                '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListS3ResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
