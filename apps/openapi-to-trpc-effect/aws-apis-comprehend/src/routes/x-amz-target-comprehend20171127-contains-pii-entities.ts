import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContainsPiiEntitiesRequestSchema, ContainsPiiEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ContainsPiiEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127ContainsPiiEntities: t.procedure
    .input(Schema.toStandardSchemaV1(ContainsPiiEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(ContainsPiiEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
