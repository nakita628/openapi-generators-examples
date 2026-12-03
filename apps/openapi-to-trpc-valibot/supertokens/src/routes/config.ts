import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatusOKSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(v.partial(v.object({ pid: v.pipe(v.string(), v.metadata({ examples: [21307] })) })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            path: v.pipe(
              v.string(),
              v.metadata({ examples: ['/usr/lib/supertokens/config.yaml'] }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('NOT_ALLOWED') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
