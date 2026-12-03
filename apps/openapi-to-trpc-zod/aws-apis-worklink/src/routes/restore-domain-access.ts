import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RestoreDomainAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const restoreDomainAccessRouter = t.router({
  postRestoreDomainAccess: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
          .min(1)
          .max(253)
          .meta({ description: 'The name of the domain.' }),
      }),
    )
    .output(RestoreDomainAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
