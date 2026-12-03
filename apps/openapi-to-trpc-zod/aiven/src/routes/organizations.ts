import { initTRPC, TRPCError } from '@trpc/server'
import {
  UserOrganizationCreateRequestBodySchema,
  UserOrganizationCreateResponseSchema,
  UserOrganizationsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure.output(UserOrganizationsListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizations: t.procedure
    .input(UserOrganizationCreateRequestBodySchema)
    .output(UserOrganizationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
