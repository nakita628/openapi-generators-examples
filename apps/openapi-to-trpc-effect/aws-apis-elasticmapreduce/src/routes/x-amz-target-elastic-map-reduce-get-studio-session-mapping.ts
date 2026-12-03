import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetStudioSessionMappingInputSchema,
  GetStudioSessionMappingOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceGetStudioSessionMapping: t.procedure
    .input(Schema.toStandardSchemaV1(GetStudioSessionMappingInputSchema))
    .output(Schema.toStandardSchemaV1(GetStudioSessionMappingOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
