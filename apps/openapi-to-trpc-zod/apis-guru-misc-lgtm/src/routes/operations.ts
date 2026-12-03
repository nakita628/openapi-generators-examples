import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationSchema } from '../components'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsOperationId: t.procedure
    .input(
      z.object({
        'operation-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
