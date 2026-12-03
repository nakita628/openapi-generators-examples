import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PayRunSchema, PayRunsSchema } from '../components'

const t = initTRPC.create()

export const PayRunsRouter = t.router({
  getPayRuns: t.procedure
    .input(
      v.partial(
        v.object({ where: v.string(), order: v.string(), page: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRuns: t.procedure
    .input(v.array(PayRunSchema))
    .output(PayRunsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunsPayRunID: t.procedure
    .input(
      v.object({
        PayRunID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRunsPayRunID: t.procedure
    .input(
      v.object({
        PayRunID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        body: v.pipe(
          v.array(PayRunSchema),
          v.metadata({ examples: ['[ { "PayRunStatus": "POSTED" } ]'] }),
        ),
      }),
    )
    .output(PayRunsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
