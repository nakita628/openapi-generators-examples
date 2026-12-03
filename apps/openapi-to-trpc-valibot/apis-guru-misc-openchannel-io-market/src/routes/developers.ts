import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const developersRouter = t.router({
  getDevelopers: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevelopersDeveloperId: t.procedure.input(v.object({ developerId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDevelopersDeveloperId: t.procedure
    .input(
      v.object({
        developerId: v.string(),
        type: v.optional(v.string()),
        email: v.optional(v.string()),
        username: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevelopersDeveloperId: t.procedure
    .input(v.object({ developerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDevelopersDeveloperId: t.procedure
    .input(
      v.object({
        developerId: v.string(),
        type: v.optional(v.string()),
        email: v.optional(v.string()),
        username: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
