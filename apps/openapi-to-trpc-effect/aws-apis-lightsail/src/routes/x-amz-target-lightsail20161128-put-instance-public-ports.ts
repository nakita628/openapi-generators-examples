import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutInstancePublicPortsRequestSchema,
  PutInstancePublicPortsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128PutInstancePublicPortsRouter = t.router({
  postXAmzTargetLightsail20161128PutInstancePublicPorts: t.procedure
    .input(Schema.toStandardSchemaV1(PutInstancePublicPortsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutInstancePublicPortsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
