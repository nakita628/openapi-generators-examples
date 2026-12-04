import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, BackupDataSchema, DumpDataScopesSchema } from '../components'

const t = initTRPC.create()

export const dumpdataRouter = t.router({
  getDumpdata: t.procedure
    .input(
      v.partial(
        v.object({
          'output-file': v.string(),
          'output-data': v.union([v.literal(0), v.literal(1)]),
          indent: v.union([v.literal(0), v.literal(1)]),
          scopes: v.array(DumpDataScopesSchema),
        }),
      ),
    )
    .output(v.union([ApiResponseSchema, BackupDataSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
