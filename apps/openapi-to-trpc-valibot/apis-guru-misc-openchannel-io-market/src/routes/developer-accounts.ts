import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const developerAccountsRouter = t.router({
  getDeveloperAccounts: t.procedure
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
  getDeveloperAccountsDeveloperAccountId: t.procedure
    .input(v.object({ developerAccountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeveloperAccountsDeveloperAccountId: t.procedure
    .input(
      v.object({
        developerAccountId: v.string(),
        developerId: v.string(),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeveloperAccountsDeveloperAccountId: t.procedure
    .input(v.object({ developerAccountId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeveloperAccountsDeveloperAccountId: t.procedure
    .input(
      v.object({
        developerAccountId: v.string(),
        developerId: v.string(),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
