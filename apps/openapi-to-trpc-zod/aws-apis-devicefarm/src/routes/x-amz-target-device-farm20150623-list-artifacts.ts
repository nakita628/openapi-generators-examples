import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  ArtifactCategorySchema,
  ListArtifactsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListArtifactsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListArtifacts: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: 'The run, job, suite, or test ARN.' }),
        ),
        type: z.intersection(
          ArtifactCategorySchema,
          z
            .any()
            .meta({
              description:
                "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
            }),
        ),
      }),
    )
    .output(ListArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
