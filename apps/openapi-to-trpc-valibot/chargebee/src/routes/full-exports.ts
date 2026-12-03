import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FullExportSchema } from '../components'

const t = initTRPC.create()

export const fullExportsRouter = t.router({
  getFullExportsStatus: t.procedure
    .input(
      v.object({
        table: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          full_export: v.pipe(
            FullExportSchema,
            v.description('Resource object representing full_export\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
