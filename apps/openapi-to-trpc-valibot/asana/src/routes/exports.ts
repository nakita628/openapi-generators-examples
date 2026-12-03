import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GraphExportRequestSchema,
  GraphExportResponseSchema,
  ResourceExportRequestSchema,
  ResourceExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsGraph: t.procedure
    .input(v.partial(v.object({ data: GraphExportRequestSchema })))
    .output(v.partial(v.object({ data: GraphExportResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsResource: t.procedure
    .input(v.partial(v.object({ data: ResourceExportRequestSchema })))
    .output(v.partial(v.object({ data: ResourceExportResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
