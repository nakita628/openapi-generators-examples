import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Psd2RegistrationLogSchema, Psd2RegistrationSchema } from '../components'

const t = initTRPC.create()

export const psd2RegistrationsRouter = t.router({
  getPsd2Registrations: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        psd2registrations: z.array(Psd2RegistrationSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2Registration: t.procedure
    .input(z.object({ 'id_psd2-registration': z.int(), expand: z.string().exactOptional() }))
    .output(Psd2RegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2registrationLogs: t.procedure
    .input(
      z.object({
        id_psd2registration: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        psd2registrationlogs: z.array(Psd2RegistrationLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
