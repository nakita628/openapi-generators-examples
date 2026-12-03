import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CurrentUserInfoResponseSchema,
  EmptyResponseSchema,
  OrganizationsResponseSchema,
  TransferProjectsToOrganizationRequestSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure
    .output(Schema.toStandardSchemaV1(CurrentUserInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeOrganizations: t.procedure
    .output(Schema.toStandardSchemaV1(OrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeProjectsTransfer: t.procedure
    .input(Schema.toStandardSchemaV1(TransferProjectsToOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
