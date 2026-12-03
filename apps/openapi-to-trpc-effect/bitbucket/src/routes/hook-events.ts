import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaginatedHookEventsSchema, SubjectTypesSchema } from '../components'

const t = initTRPC.create()

export const hookEventsRouter = t.router({
  getHookEvents: t.procedure.output(Schema.toStandardSchemaV1(SubjectTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHookEventsSubjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subject_type: Schema.Literals(['repository', 'workspace']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedHookEventsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
