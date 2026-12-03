import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetTagsForResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceSetTagsForResourceRouter = t.router({
  postXAmzTargetInspectorServiceSetTagsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(SetTagsForResourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
