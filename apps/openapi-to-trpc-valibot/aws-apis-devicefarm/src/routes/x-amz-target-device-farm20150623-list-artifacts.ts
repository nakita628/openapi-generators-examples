import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AmazonResourceNameSchema,
  ArtifactCategorySchema,
  ListArtifactsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListArtifactsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListArtifacts: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        arn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(v.any(), v.description('The run, job, suite, or test ARN.')),
        ]),
        type: v.intersect([
          ArtifactCategorySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    )
    .output(ListArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
