import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataAttributeSchema } from '../components'

const t = initTRPC.create()

export const dataAttributesInfoRouter = t.router({
  postDataAttributesInfo: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
    )
    .output(z.object({ data: DataAttributeSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
