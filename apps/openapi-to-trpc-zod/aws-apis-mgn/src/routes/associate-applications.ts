import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationIDSchema, AssociateApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const AssociateApplicationsRouter = t.router({
  postAssociateApplications: t.procedure
    .input(
      z.object({
        applicationIDs: z
          .array(ApplicationIDSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Application IDs list.' }),
        waveID: z
          .string()
          .regex(/^wave-[0-9a-zA-Z]{17}$/)
          .length(22)
          .meta({ description: 'Wave ID.' }),
      }),
    )
    .output(AssociateApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
