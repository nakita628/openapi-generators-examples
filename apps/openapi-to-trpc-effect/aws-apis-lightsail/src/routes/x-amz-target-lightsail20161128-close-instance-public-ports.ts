import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CloseInstancePublicPortsRequestSchema,
  CloseInstancePublicPortsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CloseInstancePublicPortsRouter = t.router({
  postXAmzTargetLightsail20161128CloseInstancePublicPorts: t.procedure
    .input(Schema.toStandardSchemaV1(CloseInstancePublicPortsRequestSchema))
    .output(Schema.toStandardSchemaV1(CloseInstancePublicPortsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
