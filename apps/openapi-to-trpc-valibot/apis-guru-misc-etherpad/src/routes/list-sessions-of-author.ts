import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const listSessionsOfAuthorRouter = t.router({
  getListSessionsOfAuthor: t.procedure
    .input(v.partial(v.object({ authorID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              sessions: v.array(
                v.partial(
                  v.object({
                    authorID: v.string(),
                    groupID: v.string(),
                    id: v.string(),
                    validUntil: v.pipe(v.number(), v.integer()),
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
  postListSessionsOfAuthor: t.procedure
    .input(v.partial(v.object({ authorID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              sessions: v.array(
                v.partial(
                  v.object({
                    authorID: v.string(),
                    groupID: v.string(),
                    id: v.string(),
                    validUntil: v.pipe(v.number(), v.integer()),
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
