import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetExportResponseSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExportsNameVersionResourceTypeExportType: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z_]+/)
          .min(1)
          .max(100),
        version: z
          .string()
          .regex(/[0-9]+/)
          .min(1)
          .max(64),
        resourceType: z.enum(['BOT', 'INTENT', 'SLOT_TYPE']),
        exportType: z.enum(['ALEXA_SKILLS_KIT', 'LEX']),
      }),
    )
    .output(GetExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
