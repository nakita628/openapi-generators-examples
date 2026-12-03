import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DbaasServiceNameSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointRouter = t.router({
  putDbaasExternalEndpointSourceServiceNameAttach: t.procedure
    .input(
      z.object({
        'source-service-name': DbaasServiceNameSchema,
        'dest-endpoint-id': z.uuid().meta({ description: 'External endpoint id' }),
        type: EnumExternalEndpointTypesSchema.meta({ description: 'External endpoint type' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointSourceServiceNameDetach: t.procedure
    .input(
      z.object({
        'source-service-name': DbaasServiceNameSchema,
        'integration-id': z.uuid().meta({ description: 'External Integration ID' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
