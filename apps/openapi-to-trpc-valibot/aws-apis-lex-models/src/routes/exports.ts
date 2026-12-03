import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetExportResponseSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExportsNameVersionResourceTypeExportType: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/[a-zA-Z_]+/), v.minCodePoints(1), v.maxCodePoints(100)),
        version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        resourceType: v.picklist(['BOT', 'INTENT', 'SLOT_TYPE']),
        exportType: v.picklist(['ALEXA_SKILLS_KIT', 'LEX']),
      }),
    )
    .output(GetExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
