import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const registrationRouter = t.router({
  getRegistration: t.procedure
    .input(v.object({ Code: v.pipe(v.string(), v.metadata({ examples: ['HFIHA'] })) }))
    .output(
      v.union([
        v.partial(
          v.object({
            Message: v.pipe(v.string(), v.metadata({ examples: ['Contacter Antoine Dupond'] })),
          }),
        ),
        v.partial(
          v.object({
            url: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.com'] })),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistration: t.procedure
    .input(
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
          Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          Private: v.partial(
            v.object({
              FolderId: v.pipe(v.string(), v.metadata({ examples: ['POJFA987EA'] })),
              SpaceId: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
