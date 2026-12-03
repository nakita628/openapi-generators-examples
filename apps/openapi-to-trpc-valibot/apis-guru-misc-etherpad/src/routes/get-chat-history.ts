import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getChatHistoryRouter = t.router({
  getGetChatHistory: t.procedure
    .input(v.partial(v.object({ padID: v.string(), start: v.string(), end: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              messages: v.array(
                v.partial(
                  v.object({
                    text: v.string(),
                    time: v.pipe(v.number(), v.integer()),
                    userId: v.string(),
                    userName: v.string(),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetChatHistory: t.procedure
    .input(v.partial(v.object({ padID: v.string(), start: v.string(), end: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              messages: v.array(
                v.partial(
                  v.object({
                    text: v.string(),
                    time: v.pipe(v.number(), v.integer()),
                    userId: v.string(),
                    userName: v.string(),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
