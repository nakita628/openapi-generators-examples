import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), size: v.pipe(v.number(), v.integer()) }),
      ),
    )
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
    .input(v.object({ queryMap: v.record(v.string(), v.string()) }))
    .output(v.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(v.object({ id: v.string(), messages: v.optional(v.boolean()) }))
    .output(v.union([ServiceSchema, ServiceViewSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesIdMetadata: t.procedure
    .input(
      v.object({
        id: v.string(),
        annotations: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Annotations of attached object')),
        ),
        createdOn: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Creation date of attached object'),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels put on attached object')),
        ),
        lastUpdate: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Last update of attached object'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdOperation: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationName: v.string(),
        defaultDelay: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Default delay in milliseconds to apply to mock responses on this operation',
            ),
          ),
        ),
        dispatcher: v.optional(
          v.pipe(v.string(), v.description('Type of dispatcher to apply for this operation')),
        ),
        dispatcherRules: v.optional(
          v.pipe(v.string(), v.description('Rules of dispatcher for this operation')),
        ),
        parameterConstraints: v.optional(
          v.pipe(
            v.array(ParameterConstraintSchema),
            v.description('Constraints that may apply to incoming parameters on this operation'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
