import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DbaasIntegrationSchema,
  DbaasServiceNameSchema,
  EnumIntegrationTypesSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasIntegrationRouter = t.router({
  getDbaasIntegrationId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DbaasIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasIntegrationId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        settings: z.object({}).meta({ description: 'Integration settings' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasIntegrationId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasIntegration: t.procedure
    .input(
      z.object({
        'integration-type': EnumIntegrationTypesSchema.meta({ description: 'Integration type' }),
        'source-service': DbaasServiceNameSchema.meta({ description: 'A source service' }),
        'dest-service': DbaasServiceNameSchema.meta({ description: 'A destination service' }),
        settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
