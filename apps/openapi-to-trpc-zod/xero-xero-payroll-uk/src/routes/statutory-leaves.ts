import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmployeeStatutoryLeavesSummariesSchema,
  EmployeeStatutorySickLeaveObjectSchema,
  EmployeeStatutorySickLeaveSchema,
} from '../components'

const t = initTRPC.create()

export const StatutoryLeavesRouter = t.router({
  getStatutoryLeavesSummaryEmployeeID: t.procedure
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        activeOnly: z.boolean().exactOptional(),
      }),
    )
    .output(EmployeeStatutoryLeavesSummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatutoryLeavesSick: t.procedure
    .input(EmployeeStatutorySickLeaveSchema)
    .output(EmployeeStatutorySickLeaveObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatutoryLeavesSickStatutorySickLeaveID: t.procedure
    .input(
      z.object({
        StatutorySickLeaveID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(EmployeeStatutorySickLeaveObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
