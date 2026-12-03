import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisassociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

const t = initTRPC.create()

export const DisassociateSourceServersRouter = t.router({
  postDisassociateSourceServers: t.procedure
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Source server IDs list.' }),
      }),
    )
    .output(DisassociateSourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
