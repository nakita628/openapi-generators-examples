import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginatedHookEventsSchema, SubjectTypesSchema } from '../components'

const t = initTRPC.create()

export const hookEventsRouter = t.router({
  getHookEvents: t.procedure.output(SubjectTypesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHookEventsSubjectType: t.procedure
    .input(v.object({ subject_type: v.picklist(['repository', 'workspace']) }))
    .output(PaginatedHookEventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
