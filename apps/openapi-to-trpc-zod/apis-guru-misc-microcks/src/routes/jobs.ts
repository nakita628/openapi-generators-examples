import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CounterSchema,
  ImportJobSchema,
  MetadataSchema,
  SecretRefSchema,
  ServiceRefSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.array(ImportJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(ImportJobSchema)
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCount: t.procedure.output(CounterSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ImportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        active: z
          .boolean()
          .meta({ description: 'Whether this ImportJob is active (ie. scheduled for execution)' })
          .exactOptional(),
        createdDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Creation date for this ImportJob' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
          })
          .exactOptional(),
        frequency: z.string().meta({ description: 'Reserved for future usage' }).exactOptional(),
        lastImportDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date last import was done' })
          .exactOptional(),
        lastImportError: z
          .string()
          .meta({ description: 'Error message of last import (if any)' })
          .exactOptional(),
        mainArtifact: z
          .boolean()
          .meta({
            description:
              'Flag telling if considered as primary or secondary artifact. Default to `true`',
          })
          .exactOptional(),
        metadata: MetadataSchema.meta({ description: 'Metadata of ImportJob' }).exactOptional(),
        name: z.string().meta({ description: 'Unique distinct name of this ImportJob' }),
        repositoryDisableSSLValidation: z
          .boolean()
          .meta({
            description: 'Whether to disable SSL certificate verification when checking repository',
          })
          .exactOptional(),
        repositoryUrl: z
          .string()
          .meta({ description: 'URL of mocks and tests repository artifact' }),
        secretRef: SecretRefSchema.meta({
          description: 'Reference of a Secret to used when checking repository',
        }).exactOptional(),
        serviceRefs: z
          .array(ServiceRefSchema)
          .meta({ description: 'References of Services discovered when checking repository' })
          .exactOptional(),
      }),
    )
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsIdActivate: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStart: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStop: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
