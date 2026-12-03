import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const scopeRouter = t.router({
  postScope: t.procedure
    .input(v.partial(v.object({ test: v.pipe(v.number(), v.integer()) })))
    .output(
      v.partial(
        v.object({
          job: v.pipe(v.string(), v.description('20-character ID')),
          status: v.pipe(v.string(), v.description('waiting')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopeJob: t.procedure
    .input(v.object({ job: v.string() }))
    .output(
      v.partial(
        v.object({
          exp: v.pipe(v.number(), v.integer()),
          field: v.string(),
          sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScopeJob: t.procedure.input(v.object({ job: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postScopeJob: t.procedure
    .input(v.object({ job: v.string() }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopeJob: t.procedure
    .input(v.object({ job: v.string() }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('done')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headScopeJob: t.procedure.input(v.object({ job: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
