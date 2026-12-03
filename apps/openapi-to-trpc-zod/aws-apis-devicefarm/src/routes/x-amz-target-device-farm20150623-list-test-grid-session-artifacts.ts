import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeviceFarmArnSchema,
  ListTestGridSessionArtifactsResultSchema,
  TestGridSessionArtifactCategorySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifacts: t.procedure
    .input(
      z.object({
        maxResult: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sessionArn: z.intersection(
          DeviceFarmArnSchema,
          z.any().meta({ description: 'The ARN of a <a>TestGridSession</a>. ' }),
        ),
        type: z
          .intersection(
            TestGridSessionArtifactCategorySchema,
            z.any().meta({ description: 'Limit results to a specified type of artifact.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTestGridSessionArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
