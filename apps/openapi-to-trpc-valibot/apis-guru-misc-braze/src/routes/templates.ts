import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesEmailInfo: t.procedure
    .input(
      v.partial(
        v.object({
          email_template_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['{{email_template_id}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesEmailList: t.procedure
    .input(
      v.partial(
        v.object({
          modified_after: v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-01-01T01:01:01.000000'] }),
          ),
          modified_before: v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-02-01T01:01:01.000000'] }),
          ),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
