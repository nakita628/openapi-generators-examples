import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddCustomHostnameSchema,
  DeleteCustomDomainSchemaSchema,
  ListCustomDomainSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsCurrentCustomDomains: t.procedure
    .output(Schema.toStandardSchemaV1(ListCustomDomainSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsCurrentCustomDomains: t.procedure
    .input(Schema.toStandardSchemaV1(AddCustomHostnameSchema))
    .output(Schema.toStandardSchemaV1(AddCustomHostnameSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsCurrentCustomDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteCustomDomainSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
