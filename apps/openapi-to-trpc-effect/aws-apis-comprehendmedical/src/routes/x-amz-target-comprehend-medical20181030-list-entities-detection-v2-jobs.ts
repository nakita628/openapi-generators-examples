import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListEntitiesDetectionV2JobsRequestSchema,
  ListEntitiesDetectionV2JobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2Jobs: t.procedure
    .input(Schema.toStandardSchemaV1(ListEntitiesDetectionV2JobsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListEntitiesDetectionV2JobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
