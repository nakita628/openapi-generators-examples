import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationSchema,
  InstallationServerPublicKeyListingSchema,
} from '../components'

const t = initTRPC.create()

export const installationRouter = t.router({
  getInstallation: t.procedure.output(v.array(InstallationListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInstallation: t.procedure
    .input(InstallationSchema)
    .output(InstallationCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(InstallationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationInstallationIDServerPublicKey: t.procedure
    .input(v.object({ installationID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(InstallationServerPublicKeyListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
