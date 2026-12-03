import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const UpdateApplicationRouter = t.router({
  postUpdateApplication: t.procedure
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
        description: z
          .string()
          .regex(/^[^\x00]*$/)
          .min(0)
          .max(600)
          .meta({ description: 'Application description.' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[^\s\x00]( *[^\s\x00])*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Application name.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
