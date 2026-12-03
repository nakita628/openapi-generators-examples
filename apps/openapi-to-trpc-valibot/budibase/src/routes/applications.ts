import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
    .output(ApplicationOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsAppId: t.procedure
    .input(
      v.object({
        appId: v.optional(v.string(), '{{appId}}'),
        name: v.pipe(v.string(), v.description('The name of the app.')),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL by which the app is accessed, this must be URL encoded.'),
          ),
        ),
      }),
    )
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsAppId: t.procedure
    .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdUnpublish: t.procedure
    .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdPublish: t.procedure
    .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
    .output(DeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdImport: t.procedure
    .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdExport: t.procedure
    .input(
      v.object({
        appId: v.optional(v.string(), '{{appId}}'),
        encryptPassword: v.pipe(
          v.string(),
          v.description('An optional password used to encrypt the export.'),
        ),
        excludeRows: v.pipe(
          v.boolean(),
          v.description('Set whether the internal table rows should be excluded from the export.'),
        ),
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
