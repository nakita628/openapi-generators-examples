import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const questionsRouter = t.router({
  getQuestions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          choices: Schema.optionalKey(Schema.Array(Schema.String)),
          question: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            {
              choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
              question: 'Favourite programming language?',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
