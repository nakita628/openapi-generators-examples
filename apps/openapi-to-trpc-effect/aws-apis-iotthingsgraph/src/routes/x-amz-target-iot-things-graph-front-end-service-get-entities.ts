import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEntitiesRequestSchema, GetEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetEntitiesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetEntities: t.procedure
    .input(Schema.toStandardSchemaV1(GetEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
