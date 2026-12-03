import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchivesExport: t.procedure
    .input(
      z.object({
        rules: z.array(z.any()).exactOptional(),
        directives: z.array(z.any()).exactOptional(),
        techniques: z.array(z.any()).exactOptional(),
        groups: z.array(z.any()).exactOptional(),
        include: z
          .array(z.enum(['all (default)', 'none', 'directives', 'techniques', 'groups']))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesImport: t.procedure
    .output(
      z.object({
        action: z.literal('import').meta({ description: 'The id of the action' }),
        data: z
          .object({ archiveImported: z.boolean().exactOptional() })
          .meta({ description: 'Details about archive import process' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
