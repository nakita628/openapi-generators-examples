import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationIDSchema, DisassociateApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const DisassociateApplicationsRouter = t.router({
  postDisassociateApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationIDs: Schema.Array(ApplicationIDSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'Application IDs list.' }),
          waveID: Schema.String.check(
            Schema.isPattern(/^wave-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 22, {
              expected: 'a string of 22 characters',
            }),
          ).annotate({ description: 'Wave ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateApplicationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
