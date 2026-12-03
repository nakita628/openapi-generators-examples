import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListResourcesRequestSchema, ListResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListResourcesRouter = t.router({
  postXAmzTargetCodeStar20170419ListResources: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListResourcesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
