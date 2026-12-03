import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ProfileNetworkStatusGetRequestSchema,
  ProfileNetworkStatusGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const profileRouter = t.router({
  postProfileNetworkStatusGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProfileNetworkStatusGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProfileNetworkStatusGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
