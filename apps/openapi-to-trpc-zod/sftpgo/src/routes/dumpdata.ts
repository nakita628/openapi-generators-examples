import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema, BackupDataSchema, DumpDataScopesSchema } from '../components'

const t = initTRPC.create()

export const dumpdataRouter = t.router({
  getDumpdata: t.procedure
    .input(
      z.object({
        'output-file': z.string().exactOptional(),
        'output-data': z.union([z.literal(0), z.literal(1)]).exactOptional(),
        indent: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        scopes: z.array(DumpDataScopesSchema).exactOptional(),
      }),
    )
    .output(z.xor([ApiResponseSchema, BackupDataSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
