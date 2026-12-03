import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationSchema,
  InstallationServerPublicKeyListingSchema,
} from '../components'

const t = initTRPC.create()

export const installationRouter = t.router({
  getInstallation: t.procedure.output(z.array(InstallationListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInstallation: t.procedure
    .input(InstallationSchema)
    .output(InstallationCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationInstallationIDServerPublicKey: t.procedure
    .input(z.object({ installationID: z.int() }))
    .output(z.array(InstallationServerPublicKeyListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(InstallationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
