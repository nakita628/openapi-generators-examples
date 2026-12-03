import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SchemaChangeStatusSchema, SuccessStatusSchema } from '../components'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsSchemaChanges: t.procedure.output(v.array(SchemaChangeStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOperationsSnapshot: t.procedure
    .input(v.object({ snapshot_path: v.string() }))
    .output(SuccessStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationsVote: t.procedure.output(SuccessStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOperationsCacheClear: t.procedure.output(SuccessStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOperationsDbCompact: t.procedure.output(SuccessStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
