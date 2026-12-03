import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CounterSchema,
  LabelsMapSchema,
  ParameterConstraintSchema,
  ServiceSchema,
  ServiceViewSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(z.object({ page: z.int().exactOptional(), size: z.int().exactOptional() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCount: t.procedure.output(CounterSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesLabels: t.procedure.output(LabelsMapSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesSearch: t.procedure
    .input(z.object({ queryMap: z.record(z.string(), z.string()) }))
    .output(z.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(z.object({ id: z.string(), messages: z.boolean().exactOptional() }))
    .output(z.xor([ServiceSchema, ServiceViewSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesIdMetadata: t.procedure
    .input(
      z.object({
        id: z.string(),
        annotations: z
          .record(z.string(), z.string())
          .meta({ description: 'Annotations of attached object' })
          .exactOptional(),
        createdOn: z.int().meta({ description: 'Creation date of attached object' }),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels put on attached object' })
          .exactOptional(),
        lastUpdate: z.int().meta({ description: 'Last update of attached object' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdOperation: t.procedure
    .input(
      z.object({
        id: z.string(),
        operationName: z.string(),
        defaultDelay: z
          .int()
          .meta({
            description:
              'Default delay in milliseconds to apply to mock responses on this operation',
          })
          .exactOptional(),
        dispatcher: z
          .string()
          .meta({ description: 'Type of dispatcher to apply for this operation' })
          .exactOptional(),
        dispatcherRules: z
          .string()
          .meta({ description: 'Rules of dispatcher for this operation' })
          .exactOptional(),
        parameterConstraints: z
          .array(ParameterConstraintSchema)
          .meta({
            description: 'Constraints that may apply to incoming parameters on this operation',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
