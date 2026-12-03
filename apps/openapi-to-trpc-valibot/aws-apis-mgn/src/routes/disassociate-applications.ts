import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationIDSchema, DisassociateApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const DisassociateApplicationsRouter = t.router({
  postDisassociateApplications: t.procedure
    .input(
      v.object({
        applicationIDs: v.pipe(
          v.pipe(v.array(ApplicationIDSchema), v.minLength(1), v.maxLength(50)),
          v.description('Application IDs list.'),
        ),
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
      }),
    )
    .output(DisassociateApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
