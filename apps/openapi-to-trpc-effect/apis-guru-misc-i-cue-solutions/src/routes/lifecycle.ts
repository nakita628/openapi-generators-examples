import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LifecycleManyToOneRequestSchema,
  LifecycleOneToOneRequestSchema,
  PlanningLevelDataDtoSchema,
} from '../components'

const t = initTRPC.create()

export const lifecycleRouter = t.router({
  postLifecycleManyToOne: t.procedure
    .input(Schema.toStandardSchemaV1(LifecycleManyToOneRequestSchema))
    .output(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleOneToOne: t.procedure
    .input(Schema.toStandardSchemaV1(LifecycleOneToOneRequestSchema))
    .output(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
