import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FullExportSchema } from '../components'

const t = initTRPC.create()

export const fullExportsRouter = t.router({
  getFullExportsStatus: t.procedure
    .input(
      z.object({
        table: z
          .string()
          .max(200)
          .meta({ examples: [null], deprecated: false }),
        date: z.iso.date().meta({ examples: [null], deprecated: false }),
      }),
    )
    .output(
      z
        .object({
          full_export: FullExportSchema.meta({
            description: 'Resource object representing full_export\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
