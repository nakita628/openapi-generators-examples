import { initTRPC, TRPCError } from '@trpc/server'
import {
  CurrentUserInfoResponseSchema,
  EmptyResponseSchema,
  OrganizationsResponseSchema,
  TransferProjectsToOrganizationRequestSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(CurrentUserInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeOrganizations: t.procedure.output(OrganizationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeProjectsTransfer: t.procedure
    .input(TransferProjectsToOrganizationRequestSchema)
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
