import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeviceFarmArnSchema,
  ListTestGridSessionArtifactsResultSchema,
  TestGridSessionArtifactCategorySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifacts: t.procedure
    .input(
      v.object({
        maxResult: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        sessionArn: v.intersect([
          DeviceFarmArnSchema,
          v.pipe(v.any(), v.description('The ARN of a <a>TestGridSession</a>. ')),
        ]),
        type: v.optional(
          v.intersect([
            TestGridSessionArtifactCategorySchema,
            v.pipe(v.any(), v.description('Limit results to a specified type of artifact.')),
          ]),
        ),
      }),
    )
    .output(ListTestGridSessionArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
