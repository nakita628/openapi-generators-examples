import { initTRPC, TRPCError } from '@trpc/server'
import {
  LifecycleManyToOneRequestSchema,
  LifecycleOneToOneRequestSchema,
  PlanningLevelDataDtoSchema,
} from '../components'

const t = initTRPC.create()

export const lifecycleRouter = t.router({
  postLifecycleManyToOne: t.procedure
    .input(LifecycleManyToOneRequestSchema)
    .output(PlanningLevelDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleOneToOne: t.procedure
    .input(LifecycleOneToOneRequestSchema)
    .output(PlanningLevelDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
