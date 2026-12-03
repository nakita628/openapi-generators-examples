import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  postPositions: t.procedure.output(EndpointPostPositionsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePositionsID: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointDeletePositionsIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPositionsID: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPatchPositionsIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
