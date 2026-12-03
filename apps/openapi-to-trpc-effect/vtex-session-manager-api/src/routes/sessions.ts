import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.String.annotate({
            jsonSchemaExamples: ['namespace1.key1,namespace2.key2'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessions: t.procedure
    .input(Schema.toStandardSchemaV1(CreatenewsessionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSessions: t.procedure
    .input(Schema.toStandardSchemaV1(EditsessionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
