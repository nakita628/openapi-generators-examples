import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableSharingWithAwsOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const enablesharingwithawsorganizationRouter = t.router({
  postEnablesharingwithawsorganization: t.procedure
    .output(Schema.toStandardSchemaV1(EnableSharingWithAwsOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
