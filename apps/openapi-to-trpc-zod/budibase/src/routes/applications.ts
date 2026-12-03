import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplicationOutputSchema,
  ApplicationSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  NameSearchSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  postApplications: t.procedure
    .input(ApplicationSchema)
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsAppId: t.procedure
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .output(ApplicationOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsAppId: t.procedure
    .input(
      z.object({
        appId: z.string().default('{{appId}}'),
        name: z.string().meta({ description: 'The name of the app.' }),
        url: z
          .string()
          .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsAppId: t.procedure
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdUnpublish: t.procedure
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdPublish: t.procedure
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .output(DeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdImport: t.procedure
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdExport: t.procedure
    .input(
      z.object({
        appId: z.string().default('{{appId}}'),
        encryptPassword: z
          .string()
          .meta({ description: 'An optional password used to encrypt the export.' }),
        excludeRows: z
          .boolean()
          .meta({
            description: 'Set whether the internal table rows should be excluded from the export.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsSearch: t.procedure
    .input(NameSearchSchema)
    .output(ApplicationSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
