import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AWSAccountIdSchema, ListS3ResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceListS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceListS3Resources: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        memberAccountId: z
          .intersection(
            AWSAccountIdSchema,
            z
              .any()
              .meta({
                description:
                  '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListS3ResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
