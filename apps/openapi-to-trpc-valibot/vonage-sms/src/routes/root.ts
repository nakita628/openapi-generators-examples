import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ErrorSchema, SMSSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postFormat: t.procedure
    .input(
      v.object({
        format: v.pipe(
          v.optional(v.picklist(['json', 'xml']), 'json'),
          v.metadata({ examples: ['json'] }),
        ),
      }),
    )
    .output(v.union([SMSSchema, ErrorSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
