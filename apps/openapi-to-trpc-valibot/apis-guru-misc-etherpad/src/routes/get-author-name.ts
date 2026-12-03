import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getAuthorNameRouter = t.router({
  getGetAuthorName: t.procedure
    .input(v.partial(v.object({ authorID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  colorId: v.string(),
                  id: v.string(),
                  name: v.string(),
                  timestamp: v.pipe(v.number(), v.integer()),
                }),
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
  postGetAuthorName: t.procedure
    .input(v.partial(v.object({ authorID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  colorId: v.string(),
                  id: v.string(),
                  name: v.string(),
                  timestamp: v.pipe(v.number(), v.integer()),
                }),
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
