import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedHookEventsSchema, SubjectTypesSchema } from '../components'

const t = initTRPC.create()

export const hookEventsRouter = t.router({
  getHookEvents: t.procedure.output(SubjectTypesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHookEventsSubjectType: t.procedure
    .input(z.object({ subject_type: z.enum(['repository', 'workspace']) }))
    .output(PaginatedHookEventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
