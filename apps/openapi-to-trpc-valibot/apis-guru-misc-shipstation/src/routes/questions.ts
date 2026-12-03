import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const questionsRouter = t.router({
  getQuestions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuestions: t.procedure
    .input(
      v.pipe(
        v.partial(v.object({ choices: v.array(v.string()), question: v.string() })),
        v.metadata({
          examples: [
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
