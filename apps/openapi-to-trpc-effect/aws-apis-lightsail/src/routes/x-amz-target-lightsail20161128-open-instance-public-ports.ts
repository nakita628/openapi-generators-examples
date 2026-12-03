import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OpenInstancePublicPortsRequestSchema,
  OpenInstancePublicPortsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128OpenInstancePublicPortsRouter = t.router({
  postXAmzTargetLightsail20161128OpenInstancePublicPorts: t.procedure
    .input(Schema.toStandardSchemaV1(OpenInstancePublicPortsRequestSchema))
    .output(Schema.toStandardSchemaV1(OpenInstancePublicPortsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
