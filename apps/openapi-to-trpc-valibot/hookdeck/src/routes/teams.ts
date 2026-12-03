import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddCustomHostnameSchema,
  DeleteCustomDomainSchemaSchema,
  ListCustomDomainSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsCurrentCustomDomains: t.procedure.output(ListCustomDomainSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeamsCurrentCustomDomains: t.procedure
    .input(AddCustomHostnameSchema)
    .output(AddCustomHostnameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsCurrentCustomDomainsDomainId: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(DeleteCustomDomainSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
