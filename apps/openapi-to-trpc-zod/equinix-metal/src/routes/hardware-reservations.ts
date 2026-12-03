import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HardwareReservationSchema } from '../components'

const t = initTRPC.create()

export const hardwareReservationsRouter = t.router({
  getHardwareReservationsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(HardwareReservationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareReservationsIdActivate: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(HardwareReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareReservationsIdMove: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        project_id: z.uuid().exactOptional(),
      }),
    )
    .output(HardwareReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
