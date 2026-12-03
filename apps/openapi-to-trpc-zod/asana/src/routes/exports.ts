import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GraphExportRequestSchema,
  GraphExportResponseSchema,
  ResourceExportRequestSchema,
  ResourceExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsGraph: t.procedure
    .input(z.object({ data: GraphExportRequestSchema.exactOptional() }))
    .output(z.object({ data: GraphExportResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsResource: t.procedure
    .input(z.object({ data: ResourceExportRequestSchema.exactOptional() }))
    .output(z.object({ data: ResourceExportResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
