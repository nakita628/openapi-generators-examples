import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConcurrencyGroupSchema } from '../components'

const t = initTRPC.create()

export const concurrencyGroupsRouter = t.router({
  getConcurrencyGroupsList: t.procedure.output(v.array(ConcurrencyGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteConcurrencyGroupsPruneConcurrencyId: t.procedure
    .input(v.object({ concurrency_id: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConcurrencyGroupsIdKey: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConcurrencyGroupsIdKeyStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.nullable(
        v.object({
          key: v.string(),
          deferred_from: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description(
                'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
              ),
            ),
          ),
          released_at: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description(
                'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
