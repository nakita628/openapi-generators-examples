import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetadataSchema, RefgetServiceInfoSchema } from '../components'

const t = initTRPC.create()

export const sequenceRouter = t.router({
  getSequenceServiceInfo: t.procedure.output(RefgetServiceInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSequenceId: t.procedure
    .input(
      z.object({
        id: z.string().default('6681ac2f62509cfc220d78751b8dc524'),
        start: z.int32().min(0).exactOptional(),
        end: z.int32().min(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSequenceIdMetadata: t.procedure
    .input(z.object({ id: z.string().default('6681ac2f62509cfc220d78751b8dc524') }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
